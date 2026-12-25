import { afterAll, afterEach, beforeAll, describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import {
  discoverGitHubRepositoryRulebooks,
  fetchGitHubResource,
  type ResolvedRulebook,
  resolveRulebookSource,
  resolveRulebookSourceForSync,
} from '@/rules-manager/resolver';
import {
  createRuleSyncOperation,
  createRuleSyncResourceBudget,
  type RuleSyncOperation,
  type RuleSyncResourceBudget,
} from '@/rules-manager/resource-limits';
import { type FakeGitHub, startFakeGitHub } from '../helpers/fake-github';
import { type TreeSpec, writeTree } from '../helpers/fixture-tree';
import { v1Rulebook } from '../helpers/rulebook-seeds';
import {
  createTempRoot,
  describeAsyncOutcome,
  normalize,
  removeTempRoots,
  WINDOWS_SEPARATOR_FOLDS,
} from '../helpers/temp-home';

const RESOURCE_LIMIT_ERROR = "Rule synchronization exceeds CC Safety Net's safe resource limits.";
const RULES_SUBPATH = '.cc-safety-net/rules';
const KIND_CAPS = [
  ['metadata', 524_288],
  ['commit', 262_144],
  ['tree', 16_777_216],
  ['raw', 4_194_304],
] as const;

type Kind = (typeof KIND_CAPS)[number][0];
let github: FakeGitHub;

afterEach(() => {
  github.reset();
  removeTempRoots();
});

async function observe<T>(run: (configDir: string) => Promise<T>, spec: TreeSpec = {}) {
  const root = createTempRoot('resolver-scope-');
  writeTree(root, spec);
  const before = github.requests.length;
  const value = await run(join(root, RULES_SUBPATH));
  return normalize({ value, requests: github.requests.slice(before).sort() }, [
    [root, '<root>'],
    ...WINDOWS_SEPARATOR_FOLDS,
  ]);
}

async function fetchRow(
  path: string,
  kind: Kind,
  options: Parameters<typeof fetchGitHubResource>[2] = {},
) {
  const budget = options.budget ?? createRuleSyncResourceBudget();
  const outcome = await describeAsyncOutcome(async () => {
    const result = await fetchGitHubResource(`${github.origin}${path}`, kind, {
      budget,
      timeoutMs: options.timeoutMs,
      signal: options.signal,
    });
    return {
      status: result.response.status,
      length: result.content.length,
      head: result.content.slice(0, 24),
    };
  });
  return { outcome, budget };
}

const spend = (budget: RuleSyncResourceBudget) => ({
  requests: budget.requests,
  responseBytes: budget.responseBytes,
});

async function resolutionRow(resolve: (operation: RuleSyncOperation) => Promise<ResolvedRulebook>) {
  const operation = createRuleSyncOperation(github.resolveUrl);
  const outcome = await describeAsyncOutcome(async () => {
    const resolved = await resolve(operation);
    return { spec: resolved.spec, name: resolved.rulebook.name, content: resolved.content };
  });
  return { outcome, spend: spend(operation.budget) };
}

const kindPath = (kind: Kind, label: string) =>
  `/${kind === 'raw' ? 'raw' : 'api'}/${label}-${kind}`;

describe('the bounded GitHub fetch', () => {
  beforeAll(async () => {
    github = await startFakeGitHub([]);
  });
  afterAll(() => github.close());

  test('refuses the 132nd request of an operation before it reaches the network', async () => {
    github.faults.set('/api/tiny', { kind: 'response', body: '{}' });
    const observed = await observe(async () => {
      const budget = createRuleSyncResourceBudget();
      const outcomes: string[] = [];
      for (let index = 0; index <= budget.maxRequests; index += 1) {
        const row = await fetchRow('/api/tiny', 'metadata', { budget });
        outcomes.push(row.outcome.kind === 'threw' ? row.outcome.message : 'accepted');
      }
      return { outcomes, spend: spend(budget) };
    });
    expect(observed.value.outcomes.slice(0, 131)).toEqual(Array(131).fill('accepted'));
    expect(observed.value.outcomes[131]).toBe(RESOURCE_LIMIT_ERROR);
    expect(observed.value.spend).toEqual({ requests: 131, responseBytes: 262 });
    expect(observed.requests).toHaveLength(131);
  }, 30_000);

  test('refuses the response that would overrun the operation byte budget', async () => {
    github.faults.set('/api/six-hundred', { kind: 'response', body: Buffer.alloc(600, 0x20) });
    const observed = await observe(async () => {
      const budget = createRuleSyncResourceBudget({ maxResponseBytes: 1000 });
      const first = await fetchRow('/api/six-hundred', 'raw', { budget });
      const second = await fetchRow('/api/six-hundred', 'raw', { budget });
      return {
        first: first.outcome,
        second: second.outcome,
        requests: budget.requests,
        overBudget: budget.responseBytes > budget.maxResponseBytes,
      };
    });
    expect(observed.value.first).toEqual({
      kind: 'returned',
      value: { status: 200, length: 600, head: ' '.repeat(24) },
    });
    expect(observed.value.second).toEqual({ kind: 'threw', message: RESOURCE_LIMIT_ERROR });
    expect(observed.value).toMatchObject({ requests: 2, overBudget: true });
  });

  test('refuses a declared Content-Length over the cap without reading a byte', async () => {
    github.faults.set('/raw/declared', {
      kind: 'response',
      headers: { 'content-length': String(4_194_304 + 1) },
      body: '{}',
    });
    const observed = await observe(async () => {
      const row = await fetchRow('/raw/declared', 'raw');
      return { outcome: row.outcome, spend: spend(row.budget) };
    });
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'GitHub raw response exceeds 4194304 bytes',
    });
    expect(observed.value.spend).toEqual({ requests: 1, responseBytes: 0 });
  });

  test.each(KIND_CAPS)(
    'refuses a %s body one byte past its cap while it streams',
    async (kind, cap) => {
      github.faults.set(kindPath(kind, 'overflow'), {
        kind: 'response',
        body: Buffer.alloc(cap + 1, 0x20),
      });
      const observed = await observe(async () => {
        const row = await fetchRow(kindPath(kind, 'overflow'), kind);
        return { outcome: row.outcome, requests: row.budget.requests };
      });
      expect(observed.value).toEqual({
        outcome: { kind: 'threw', message: `GitHub ${kind} response exceeds ${cap} bytes` },
        requests: 1,
      });
    },
    30_000,
  );

  test.each(KIND_CAPS)(
    'accepts a %s body of exactly its cap',
    async (kind, cap) => {
      github.faults.set(kindPath(kind, 'exact'), {
        kind: 'response',
        body: Buffer.concat([Buffer.from('{}'), Buffer.alloc(cap - 2, 0x20)]),
      });
      const observed = await observe(async () => {
        const row = await fetchRow(kindPath(kind, 'exact'), kind);
        return { outcome: row.outcome, spend: spend(row.budget) };
      });
      expect(observed.value).toEqual({
        outcome: {
          kind: 'returned',
          value: { status: 200, length: cap, head: `{}${' '.repeat(22)}` },
        },
        spend: { requests: 1, responseBytes: cap },
      });
    },
    30_000,
  );

  test('reassembles multibyte text split across writes', async () => {
    const body = '{"n":"é\u{1f600}"}';
    github.faults.set('/raw/multibyte', { kind: 'response', body, chunkBoundaries: [7, 10] });
    const observed = await observe(async () => {
      const row = await fetchRow('/raw/multibyte', 'raw');
      return { outcome: row.outcome, spend: spend(row.budget) };
    });
    expect(observed.value).toEqual({
      outcome: { kind: 'returned', value: { status: 200, length: body.length, head: body } },
      spend: { requests: 1, responseBytes: 14 },
    });
  });

  test('gives up on a body that never ends', async () => {
    github.faults.set('/api/stalled', { kind: 'response', body: '{', endless: true });
    const observed = await observe(async () => {
      const row = await fetchRow('/api/stalled', 'metadata', { timeoutMs: 50 });
      return { outcome: row.outcome, requests: row.budget.requests };
    });
    expect(observed.value).toEqual({
      outcome: { kind: 'threw', message: 'GitHub request timed out' },
      requests: 1,
    });
  });

  test('refuses to follow a redirect', async () => {
    github.faults.set('/api/moved', {
      kind: 'response',
      status: 302,
      headers: { location: `${github.origin}/api/tiny` },
    });
    const observed = await observe(async () => {
      const row = await fetchRow('/api/moved', 'metadata');
      return { outcome: row.outcome, spend: spend(row.budget) };
    });
    expect(observed.value.outcome.kind).toBe('threw');
    expect(observed.value.spend).toEqual({ requests: 1, responseBytes: 0 });
    expect(observed.requests).toEqual(['GET /api/moved']);
  });

  test('charges a failed request without reading its body', async () => {
    github.faults.set('/api/server-error', {
      kind: 'response',
      status: 500,
      body: Buffer.alloc(100 * 1024, 0x20),
    });
    const observed = await observe(async () => {
      const row = await fetchRow('/api/server-error', 'metadata');
      return { outcome: row.outcome, spend: spend(row.budget) };
    });
    expect(observed.value).toEqual({
      outcome: { kind: 'returned', value: { status: 500, length: 0, head: '' } },
      spend: { requests: 1, responseBytes: 0 },
    });
  });

  test('refuses an already-aborted operation before it sends anything', async () => {
    github.faults.set('/api/tiny', { kind: 'response', body: '{}' });
    const observed = await observe(async () => {
      const controller = new AbortController();
      controller.abort(new Error('operation cancelled'));
      const row = await fetchRow('/api/tiny', 'metadata', { signal: controller.signal });
      return { outcome: row.outcome, spend: spend(row.budget) };
    });
    expect(observed.value).toEqual({
      outcome: { kind: 'threw', message: 'operation cancelled' },
      spend: { requests: 0, responseBytes: 0 },
    });
    expect(observed.requests).toEqual([]);
  });
});

describe('repository discovery', () => {
  const catalogSha = 'a'.repeat(40);
  const releaseSha = 'b'.repeat(40);
  const emptySha = 'e'.repeat(40);
  const treePath = `/api/repos/acme/catalog/git/trees/${catalogSha}`;

  beforeAll(async () => {
    github = await startFakeGitHub([
      {
        owner: 'acme',
        repo: 'catalog',
        defaultBranch: 'main',
        refs: { main: catalogSha, 'release/v2': releaseSha },
        trees: {
          [catalogSha]: { team: v1Rulebook('team'), infra: v1Rulebook('infra') },
          [releaseSha]: { team: v1Rulebook('team') },
        },
      },
      {
        owner: 'acme',
        repo: 'empty',
        defaultBranch: 'main',
        refs: { main: emptySha },
        trees: { [emptySha]: {} },
      },
    ]);
  });
  afterAll(() => github.close());

  const discovery = (source: string, ref?: string) =>
    observe(async () => {
      const operation = createRuleSyncOperation(github.resolveUrl);
      const outcome = await describeAsyncOutcome(() =>
        discoverGitHubRepositoryRulebooks(source, { ref, operation }),
      );
      return { outcome, spend: spend(operation.budget) };
    });

  test('lists every rulebook of the default branch, sorted and pinned to a commit', async () => {
    const observed = await discovery('acme/catalog');
    expect(observed.value.outcome).toEqual({
      kind: 'returned',
      value: {
        source: 'acme/catalog',
        owner: 'acme',
        repo: 'catalog',
        ref: 'main',
        commit: catalogSha,
        names: ['infra', 'team'],
      },
    });
    expect(observed.value.spend.requests).toBe(3);
    expect(observed.requests).toEqual([
      'GET /api/repos/acme/catalog',
      'GET /api/repos/acme/catalog/commits/main',
      `GET /api/repos/acme/catalog/git/trees/${catalogSha}?recursive=1`,
    ]);
  });

  test('an explicit ref skips the metadata request', async () => {
    const observed = await discovery('acme/catalog', 'release/v2');
    expect(observed.value.outcome).toEqual({
      kind: 'returned',
      value: {
        source: 'acme/catalog',
        owner: 'acme',
        repo: 'catalog',
        ref: 'release/v2',
        commit: releaseSha,
        names: ['team'],
      },
    });
    expect(observed.value.spend.requests).toBe(2);
    expect(observed.requests).toEqual([
      'GET /api/repos/acme/catalog/commits/release%2Fv2',
      `GET /api/repos/acme/catalog/git/trees/${releaseSha}?recursive=1`,
    ]);
  });

  test('a ref that is not a path segment is refused before any request', async () => {
    const observed = await discovery('acme/catalog', 'bad ref');
    expect(observed.value).toEqual({
      outcome: {
        kind: 'threw',
        message: 'GitHub rulebook refs must use valid path segments: bad ref',
      },
      spend: { requests: 0, responseBytes: 0 },
    });
    expect(observed.requests).toEqual([]);
  });

  test('a ref GitHub does not know reports the status it answered with', async () => {
    const observed = await discovery('acme/catalog', 'nope');
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'Failed to resolve acme/catalog: GitHub returned 404',
    });
    expect(observed.requests).toEqual(['GET /api/repos/acme/catalog/commits/nope']);
  });

  test('a repository with nothing under the rules directory names the directory', async () => {
    const observed = await discovery('acme/empty');
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'No rulebooks found in acme/empty under .cc-safety-net/rules/',
    });
    expect(observed.value.spend.requests).toBe(3);
  });

  test('a source that is not owner/repo is refused before any request', async () => {
    const observed = await discovery('not a repo');
    expect(observed.value).toEqual({
      outcome: { kind: 'threw', message: 'Invalid GitHub repository source: not a repo' },
      spend: { requests: 0, responseBytes: 0 },
    });
    expect(observed.requests).toEqual([]);
  });

  test('a tree response that is not an object is refused', async () => {
    github.faults.set(treePath, { kind: 'response', body: '[]' });
    const observed = await discovery('acme/catalog');
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'Failed to inspect acme/catalog: unexpected GitHub tree response',
    });
  });

  test('a repository without a default branch is refused', async () => {
    github.faults.set('/api/repos/acme/catalog', {
      kind: 'response',
      body: '{"default_branch":""}',
    });
    const observed = await discovery('acme/catalog');
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'Failed to inspect acme/catalog: missing default branch',
    });
    expect(observed.value.spend.requests).toBe(1);
  });
});

describe('rulebook resolution', () => {
  const rulesSha = 'c'.repeat(40);
  const rawPath = (name: string) =>
    `/raw/acme/rules/${rulesSha}/.cc-safety-net/rules/${name}/rulebook.json`;
  const publishedTeam = v1Rulebook('team');
  const vendoredTeam = v1Rulebook('team', [
    {
      name: 'block-docker-system-prune',
      command: 'docker',
      subcommand: 'system',
      block_args: ['prune'],
      reason: 'Vendored copy.',
    },
  ]);
  const fetchedTeam = {
    kind: 'returned' as const,
    value: { spec: 'acme/rules#main/team', name: 'team', content: publishedTeam },
  };
  const vendored = (name: string, content: string) => ({
    [`${RULES_SUBPATH}/${name}/rulebook.json`]: content,
  });

  beforeAll(async () => {
    github = await startFakeGitHub([
      {
        owner: 'acme',
        repo: 'rules',
        defaultBranch: 'main',
        refs: { main: rulesSha },
        trees: {
          [rulesSha]: { team: publishedTeam, skewed: v1Rulebook('other') },
        },
      },
    ]);
  });
  afterAll(() => github.close());

  const resolution = (spec: string, tree: TreeSpec = {}) =>
    observe(
      (configDir) =>
        resolutionRow((operation) => resolveRulebookSource(spec, configDir, undefined, operation)),
      tree,
    );

  const forSync = (
    spec: string,
    refetch: boolean,
    fetchWhenMissing: boolean,
    tree: TreeSpec = {},
  ) =>
    observe(
      (configDir) =>
        resolutionRow((operation) =>
          resolveRulebookSourceForSync(
            spec,
            configDir,
            undefined,
            operation,
            refetch,
            fetchWhenMissing,
          ),
        ),
      tree,
    );

  test('a local source resolves to the file the scope holds', async () => {
    const observed = await resolution('team', vendored('team', publishedTeam));
    expect(observed.value).toEqual({
      outcome: {
        kind: 'returned',
        value: { spec: 'team', name: 'team', content: publishedTeam },
      },
      spend: { requests: 0, responseBytes: 0 },
    });
    expect(observed.requests).toEqual([]);
  });

  test('a local rulebook that is not JSON is refused', async () => {
    const observed = await resolution('team', vendored('team', 'not json'));
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'Invalid local rulebook source.',
    });
  });

  test('a source that is not a bare name is refused before any read', async () => {
    const observed = await resolution('bad name');
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message:
        'Local rulebook sources must be bare names matching /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/: bad name',
    });
  });

  test('a GitHub source resolves the ref to a commit and fetches that commit', async () => {
    const observed = await resolution('acme/rules#main/team');
    expect(observed.value.outcome).toEqual(fetchedTeam);
    expect(observed.value.spend.requests).toBe(2);
    expect(observed.requests).toEqual([
      'GET /api/repos/acme/rules/commits/main',
      `GET ${rawPath('team')}`,
    ]);
  });

  test('a fetched rulebook naming itself something else is refused', async () => {
    const observed = await resolution('acme/rules#main/skewed');
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'rulebook name "other" must match GitHub source "skewed"',
    });
  });

  test('a raw response GitHub failed reports the status', async () => {
    github.faults.set(rawPath('team'), { kind: 'response', status: 500, body: 'no' });
    const observed = await resolution('acme/rules#main/team');
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: 'Failed to fetch acme/rules#main/team: GitHub raw returned 500',
    });
    expect(observed.value.spend.requests).toBe(2);
  });

  test('a vendored copy is read without a request', async () => {
    const observed = await forSync(
      'acme/rules#main/team',
      false,
      false,
      vendored('team', vendoredTeam),
    );
    expect(observed.value).toEqual({
      outcome: {
        kind: 'returned',
        value: { spec: 'acme/rules#main/team', name: 'team', content: vendoredTeam },
      },
      spend: { requests: 0, responseBytes: 0 },
    });
    expect(observed.requests).toEqual([]);
  });

  test('a refresh fetches over the vendored copy', async () => {
    const observed = await forSync(
      'acme/rules#main/team',
      true,
      false,
      vendored('team', vendoredTeam),
    );
    expect(observed.value.outcome).toEqual(fetchedTeam);
    expect(observed.value.spend.requests).toBe(2);
  });

  test('an unselected source with nothing vendored is reported, not fetched', async () => {
    const observed = await forSync('acme/rules#main/team', false, false);
    expect(observed.value).toEqual({
      outcome: {
        kind: 'threw',
        message:
          'acme/rules#main/team is not vendored; run rule update acme/rules#main/team to vendor it',
      },
      spend: { requests: 0, responseBytes: 0 },
    });
    expect(observed.requests).toEqual([]);
  });

  test('a source with nothing vendored is fetched when the run may heal it', async () => {
    const observed = await forSync('acme/rules#main/team', false, true);
    expect(observed.value.outcome).toEqual(fetchedTeam);
    expect(observed.value.spend.requests).toBe(2);
  });

  test('a vendored copy naming itself something else names the file', async () => {
    const observed = await forSync(
      'acme/rules#main/team',
      false,
      false,
      vendored('team', v1Rulebook('other')),
    );
    expect(observed.value.outcome).toEqual({
      kind: 'threw',
      message: `rulebook name "other" in <root>/${RULES_SUBPATH}/team/rulebook.json must match "team"`,
    });
    expect(observed.requests).toEqual([]);
  });
});
