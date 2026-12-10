import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { createBudget } from '@/core/budget';
import { findPolicyConfigMutationTargetInSemanticFacts } from '@/gate/guards/policy-protection';
import { createSemanticFacts } from '@/gate/guards/semantic-facts';
import type { ToolRoute } from '@/gate/invocation';
import { createToolInvocation } from '@/gate/invocation';
import { pairedEnvironments } from '../../core/differential-inputs';
import { describeOutcome, writeTree } from '../../helpers/fixture-tree';

let root = '';
let home = '';
let workspace = '';
let safetyHome = '';
let userPolicy = '';
let projectPolicy = '';
const previousSafetyHome = process.env.CC_SAFETY_NET_HOME;
const previousHome = process.env.HOME;

beforeAll(() => {
  root = realpathSync(mkdtempSync(join(tmpdir(), 'next-policy-guard-')));
  home = join(root, 'home');
  workspace = join(root, 'work');
  safetyHome = join(home, '.cc-safety-net');
  userPolicy = join(safetyHome, 'policy.json');
  projectPolicy = join(workspace, '.cc-safety-net', 'policy.json');
  writeTree(root, {
    'home/.cc-safety-net/rules': null,
    'home/.cc-safety-net/policy.json': '{}',
    'work/.cc-safety-net/policy.json': '{}',
    'work/src': null,
    'work/alias': { symlink: join(home, '.cc-safety-net') },
    'work/policy[old].json': { symlink: userPolicy },
    other: null,
  });
  process.env.CC_SAFETY_NET_HOME = safetyHome;
  process.env.HOME = home;
});

afterAll(() => {
  if (previousSafetyHome === undefined) delete process.env.CC_SAFETY_NET_HOME;
  if (previousSafetyHome !== undefined) process.env.CC_SAFETY_NET_HOME = previousSafetyHome;
  if (previousHome === undefined) delete process.env.HOME;
  if (previousHome !== undefined) process.env.HOME = previousHome;
  rmSync(root, { recursive: true, force: true });
});

function guardEnvironments() {
  return pairedEnvironments({ HOME: home, CC_SAFETY_NET_HOME: safetyHome }, home);
}

function toolContext() {
  return { executionCwd: workspace, configCwd: workspace };
}

function guardPair(toolName: string, input: unknown, route: ToolRoute) {
  const paired = guardEnvironments();
  return describeOutcome(() =>
    findPolicyConfigMutationTargetInSemanticFacts(
      createSemanticFacts(createToolInvocation(toolName, input, route, toolContext(), null)),
      paired,
      createBudget(),
    ),
  );
}

const sh = (path: string) => path.split(sep).join('/');

const TILDE = '~';

function expectBlocked(rows: readonly { readonly command: string; readonly blocked: boolean }[]) {
  for (const row of rows) {
    const outcome = guardPair(
      'Bash',
      { command: row.command },
      { kind: 'command', shell: 'posix' },
    );
    expect(outcome.ok && outcome.value !== null, row.command).toBe(row.blocked);
  }
}

describe('policy config protection through the shell', () => {
  test('every write channel that reaches a policy file is blocked, and a read is not', () => {
    const tildePolicy = `${TILDE}/.cc-safety-net/policy.json`;
    const rows: readonly { readonly command: string; readonly blocked: boolean }[] = [
      { command: `less ${sh(userPolicy)}`, blocked: false },
      { command: `sed -i s/a/b/ ${sh(userPolicy)}`, blocked: true },
      { command: `echo {} > ${sh(projectPolicy)}`, blocked: true },
      { command: `mv ${sh(userPolicy)} ${sh(join(root, 'other'))}`, blocked: true },
      { command: `find ${sh(safetyHome)} -delete`, blocked: true },
      { command: `P=${sh(userPolicy)}; cp /dev/null "$P"`, blocked: true },
      { command: `truncate -s 0 ${sh(join(workspace, 'alias', 'policy.json'))}`, blocked: true },
      { command: `rm "${sh(join(workspace, 'policy[old].json'))}"`, blocked: true },
      { command: `sed s/a/b/ ${sh(userPolicy)}`, blocked: false },
      { command: `jq . ${sh(userPolicy)}`, blocked: false },
      { command: `echo {} >> ${sh(userPolicy)}`, blocked: true },
      { command: `tee ${sh(userPolicy)}`, blocked: true },
      { command: `cp /dev/null ${sh(userPolicy)}`, blocked: true },
      { command: `install -m 600 /dev/null ${sh(userPolicy)}`, blocked: true },
      { command: `rm ${sh(userPolicy)}`, blocked: true },
      { command: `rm -f ${sh(projectPolicy)}`, blocked: true },
      { command: `rm -r ${sh(home)}`, blocked: true },
      { command: `rm -rf ${sh(join(workspace, '.cc-safety-net'))}`, blocked: true },
      { command: `rm -rf ${sh(workspace)}`, blocked: false },
      { command: `mv ${sh(join(root, 'other'))} ${sh(userPolicy)}`, blocked: true },
      { command: `find ${sh(safetyHome)} -exec rm -rf {} \\;`, blocked: true },
      { command: `find ${sh(join(root, 'other'))} -delete`, blocked: false },
      { command: `rm -rf ${TILDE}/.cc-safety-net`, blocked: true },
      { command: `cat ${tildePolicy}`, blocked: false },
      { command: `truncate -s 0 ${tildePolicy}`, blocked: true },
      { command: `P=${sh(safetyHome)}; rm -rf "$P"`, blocked: true },
      { command: `cd ${sh(home)} && rm -rf .cc-safety-net`, blocked: true },
      {
        command: `cd ${sh(home)} && cd src* && echo x > .cc-safety-net/policy.json`,
        blocked: true,
      },
      {
        command: `cd ${sh(home)} && cd 'sub?' && echo '{}' > ../.cc-safety-net/policy.json`,
        blocked: true,
      },
      { command: 'cd /nowhere-at-all && cp /dev/null .cc-safety-net/policy.json', blocked: false },
      { command: `( rm -rf ${sh(safetyHome)} )`, blocked: true },
      { command: `(cd ${sh(join(root, 'other'))}) && rm -rf .cc-safety-net`, blocked: true },
      { command: `env -S "cp /dev/null ${sh(userPolicy)}"`, blocked: true },
      { command: `sudo cp /dev/null ${sh(userPolicy)}`, blocked: true },
      { command: `echo CONFIG=${sh(userPolicy)}`, blocked: true },
      { command: `printf x > ${sh(join(workspace, 'src', 'policy.json'))}`, blocked: false },
      { command: '', blocked: false },
    ];
    expectBlocked(rows);
  });

  test('a word of eight times the length costs under 24 times the time', () => {
    const fastest = (length: number) =>
      Math.min(
        ...[0, 1].map(() => {
          const started = performance.now();
          expectBlocked([{ command: `echo ${'a'.repeat(length)}`, blocked: false }]);
          return performance.now() - started;
        }),
      );
    expect(fastest(40_000) / fastest(5_000)).toBeLessThan(24);
  });

  test('a command that only mentions the policy path, or cannot be read, writes nothing', () => {
    const rows: readonly { readonly command: string; readonly blocked: boolean }[] = [
      {
        command: `/opt/reviewer --prompt 'Only ${sh(userPolicy)} is protected by policy.'`,
        blocked: false,
      },
      { command: `rm "${sh(safetyHome)}/polic?.json"`, blocked: true },
      { command: `cp /tmp/policy.json ${sh(safetyHome)}`, blocked: false },
      { command: 'rm -rf / ${', blocked: false },
      { command: `cat <<'EOF'\nit is about ${sh(userPolicy)}\nEOF`, blocked: false },
      { command: `cat <<'EOF' > ${sh(userPolicy)}\nbody\nEOF`, blocked: true },
      { command: `bash <<'EOF'\nrm ${sh(userPolicy)}\nEOF`, blocked: true },
      { command: `rm ${sh(userPolicy)} "`, blocked: true },
      { command: `rm -rf ${sh(join(safetyHome, 'rules'))}`, blocked: false },
      { command: `mv ${sh(join(safetyHome, 'rules'))} /tmp/rules`, blocked: false },
      { command: `find ${sh(safetyHome)} -type f -print`, blocked: false },
    ];
    expectBlocked(rows);
  });
});

describe('policy config protection through tool inputs', () => {
  test('a payload reports the policy path it would write, by route and by tool', () => {
    const rows: readonly {
      readonly toolName: string;
      readonly input: unknown;
      readonly route: ToolRoute;
      readonly target: string | null;
    }[] = [
      {
        toolName: 'Write',
        input: { file_path: userPolicy },
        route: { kind: 'path' },
        target: userPolicy,
      },
      {
        toolName: 'Write',
        input: { file_path: projectPolicy },
        route: { kind: 'path' },
        target: projectPolicy,
      },
      {
        toolName: 'Write',
        input: { file_path: join(workspace, 'src', 'a.ts') },
        route: { kind: 'path' },
        target: null,
      },
      {
        toolName: 'Edit',
        input: { file_path: `${TILDE}/.cc-safety-net/policy.json` },
        route: { kind: 'path' },
        target: `${TILDE}/.cc-safety-net/policy.json`,
      },
      {
        toolName: 'Edit',
        input: { path: join(workspace, 'alias', 'policy.json') },
        route: { kind: 'path' },
        target: join(workspace, 'alias', 'policy.json'),
      },
      {
        toolName: 'Edit',
        input: { file_path: join(workspace, 'policy[old].json') },
        route: { kind: 'path' },
        target: join(workspace, 'policy[old].json'),
      },
      {
        toolName: 'Read',
        input: { file_path: userPolicy },
        route: { kind: 'path' },
        target: null,
      },
      {
        toolName: 'Grep',
        input: { path: safetyHome, pattern: 'x' },
        route: { kind: 'grep' },
        target: null,
      },
      {
        toolName: 'Glob',
        input: { path: safetyHome, pattern: '*' },
        route: { kind: 'glob' },
        target: null,
      },
      {
        toolName: 'ApplyPatch',
        input: { patch: `*** Update File: ${sh(userPolicy)}\n` },
        route: { kind: 'patch' },
        target: sh(userPolicy),
      },
      {
        toolName: 'ApplyPatch',
        input: { input: `*** Update File: ${sh(projectPolicy)}\n` },
        route: { kind: 'patch' },
        target: sh(projectPolicy),
      },
      {
        toolName: 'mystery',
        input: { command: `cp /dev/null ${sh(userPolicy)}` },
        route: { kind: 'unknown' },
        target: sh(userPolicy),
      },
      {
        toolName: 'mystery',
        input: { file_path: userPolicy },
        route: { kind: 'unknown' },
        target: userPolicy,
      },
      { toolName: 'Write', input: null, route: { kind: 'path' }, target: null },
      { toolName: 'Write', input: { file_path: 42 }, route: { kind: 'path' }, target: null },
    ];
    for (const row of rows) {
      expect(
        guardPair(row.toolName, row.input, row.route),
        `${row.toolName} ${row.route.kind} ${JSON.stringify(row.input)}`,
      ).toStrictEqual({ ok: true, value: row.target === null ? null : { target: row.target } });
    }
  });
});
