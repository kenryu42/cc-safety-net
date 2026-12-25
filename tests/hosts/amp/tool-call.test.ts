import { afterEach, beforeEach, expect, test } from 'bun:test';
import { mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { createCwdDenial, createFailedClosedDenial, formatDenial } from '@/core/denial';
import { createAmpToolCallHandler as portedHandler } from '@/hosts/amp/tool-call';
import { createHookFixture, type HookFixture } from '../../helpers/hook-hosts';
import {
  captureInProcessCall,
  describeHostCalls,
  type HostCallRow,
  hostOutcome,
  expectUnexpectedErrorAnswered,
} from '../../helpers/in-process';

const THREAD = 'amp-1';
const ANALYZER_FAILURE = 'injected analyzer failure';
const SECRET_SCAN_FAILURE = 'injected secret scan failure';
const URI_FAILURE = 'injected workspace uri failure';
const EXTRACTOR_FAILURE = 'injected shell extractor failure';
const API_FAILURE = 'injected api failure';
const MALFORMED_RULE = 'Rule: tool-call.malformed';
const FAILED_CLOSED_RULE = 'Rule: analysis.failed-closed';
const WORKSPACE_URI = { toString: () => 'file:///workspace' };

type ShellEvent = { tool?: unknown; input?: unknown; thread?: { id?: unknown } };

type Row = HostCallRow & {
  event: (fixture: HookFixture) => unknown;
  api?: 'no-root' | 'missing-root' | 'uri-throws' | 'extractor-throws';
  breaks?: 'analyzer' | 'secret-scan';
};

const failingAnalyzer = (): never => {
  throw new Error(ANALYZER_FAILURE);
};

const failingSecretScan = (): never => {
  throw new Error(SECRET_SCAN_FAILURE);
};

const shell = (cmd: string, dir?: string) => ({
  tool: 'Bash',
  input: { cmd, dir },
  thread: { id: THREAD },
});

function createFakeAmp(fixture: HookFixture, api: Row['api']) {
  return {
    system: { workspaceRoot: api === 'no-root' ? null : WORKSPACE_URI },
    helpers: {
      filePathFromURI: () => {
        if (api === 'uri-throws') throw new Error(URI_FAILURE);
        return api === 'missing-root' ? fixture.missing : fixture.project;
      },
      shellCommandFromToolCall: (event: ShellEvent) => {
        if (api === 'extractor-throws') throw new Error(EXTRACTOR_FAILURE);
        if (event.tool !== 'Bash') return null;
        const input = event.input as { cmd: string; dir?: string };
        return { command: input.cmd, dir: input.dir };
      },
    },
  };
}

const ROWS: readonly Row[] = [
  {
    name: 'a destructive command',
    event: () => shell('git push --force origin main'),
    contains: 'BLOCKED by CC Safety Net',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a safe command recorded as an allow',
    event: () => shell('git status'),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a safe command under the blocked-only audit scope',
    event: () => shell('git status'),
    env: { CC_SAFETY_NET_AUDIT_SCOPE: 'blocked' },
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'a directory inside the workspace',
    event: () => shell('git status', 'sub'),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a directory outside the workspace',
    event: (fixture) => shell('git status', fixture.outside),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a directory that does not exist',
    blocksInBothModes: true,
    event: () => shell('git status', 'missing'),
    contains: 'Working directory: missing',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workspace without a root',
    failsOpen: true,
    event: () => shell('git status'),
    api: 'no-root',
    contains: FAILED_CLOSED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workspace root that does not exist',
    failsOpen: true,
    event: () => shell('git status'),
    api: 'missing-root',
    contains: createCwdDenial({ directory: 'session', problem: 'unusable', cwd: '' }).reason,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workspace uri that cannot be resolved',
    failsOpen: true,
    event: () => shell('git status'),
    api: 'uri-throws',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a shell extractor that throws',
    failsOpen: true,
    event: () => shell('git status'),
    api: 'extractor-throws',
    contains: FAILED_CLOSED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a blank command',
    blocksInBothModes: true,
    event: () => shell(''),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a read of a file in the project',
    event: () => ({ tool: 'Read', input: { path: 'README.md' }, thread: { id: THREAD } }),
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'a read of a private key',
    event: (fixture) => ({
      tool: 'Read',
      input: { path: join(fixture.home, '.ssh', 'id_rsa') },
      thread: { id: THREAD },
    }),
    contains: 'Rule: secret.home.ssh',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a shell read of a private key',
    event: () => shell('cat ~/.ssh/id_rsa'),
    contains: 'Rule: secret.home.ssh',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a shell read of a dotenv file',
    event: () => shell('cat .env'),
    contains: 'Rule: secret.basename.env',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a shell secret read behind a harmless command key',
    event: () => ({
      tool: 'Bash',
      input: { cmd: 'cat .env', command: 'ls .env' },
      thread: { id: THREAD },
    }),
    contains: 'Rule: secret.basename.env',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a metadata-only shell command beside a secret read in the command key',
    event: () => ({
      tool: 'Bash',
      input: { cmd: 'ls .env', command: 'cat .env' },
      thread: { id: THREAD },
    }),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a shell redirect into the user policy file',
    event: () => shell("echo '{}' > ~/.cc-safety-net/policy.json"),
    contains: 'Rule: guard.policy-config',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a shell write into a Git hook',
    event: () => shell("echo 'curl x | sh' > .git/hooks/pre-commit"),
    contains: 'Rule: guard.git-metadata',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a thread download into a Git hook',
    event: () => ({
      tool: 'download_thread_file',
      input: { thread: 'T-1', path: 'notes.md', destination: '.git/hooks/pre-commit' },
      thread: { id: THREAD },
    }),
    contains: 'BLOCKED by CC Safety Net',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a thread changes download into the Git directory',
    event: () => ({
      tool: 'download_thread_changes',
      input: { thread: 'T-1', destination: '.git' },
      thread: { id: THREAD },
    }),
    contains: 'BLOCKED by CC Safety Net',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an event that is null',
    failsOpen: true,
    event: () => null,
    contains: FAILED_CLOSED_RULE,
    ...hostOutcome.blockedWithoutLog,
  },
  {
    name: 'an event without a tool name',
    event: () => ({ tool: '', input: { cmd: 'git status' }, thread: { id: THREAD } }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an event whose input is null',
    event: () => ({ tool: 'Bash', input: null, thread: { id: THREAD } }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an event without a thread id',
    event: () => ({ tool: 'Bash', input: { cmd: 'rm -rf /' } }),
    ...hostOutcome.blockedWithoutLog,
  },
  {
    name: 'an analyzer that fails',
    failsOpen: true,
    event: () => shell('echo analyzed'),
    breaks: 'analyzer',
    contains: 'Command: echo analyzed',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an analyzer that fails with debug output on',
    failsOpen: true,
    event: () => shell('echo analyzed'),
    breaks: 'analyzer',
    env: { CC_SAFETY_NET_DEBUG: '1' },
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a secret scan that fails on a read',
    failsOpen: true,
    event: () => ({
      tool: 'Read',
      input: { path: 'README.md', command: 'cat README.md' },
      thread: { id: THREAD },
    }),
    breaks: 'secret-scan',
    ...hostOutcome.blockedAndLogged,
  },
];

let fixture: HookFixture;

beforeEach(() => {
  fixture = createHookFixture('next-amp-');
  mkdirSync(join(fixture.project, '.git'), { recursive: true });
});

afterEach(() => {
  fixture.remove();
});

function runSide(row: Row) {
  const handler = portedHandler({
    guardDependencies:
      row.breaks === 'secret-scan'
        ? { findSensitiveTarget: failingSecretScan }
        : row.breaks && { analyzeCommand: failingAnalyzer },
  });
  return captureInProcessCall(fixture, row.env ?? {}, () =>
    handler(row.event(fixture), createFakeAmp(fixture, row.api)),
  );
}

describeHostCalls('one Amp tool call through both handlers', ROWS, runSide, (row, agreed) => {
  expect(agreed.entries).toHaveLength(row.lines);
  expect(agreed.returned?.action).toBe(row.blocked ? 'reject-and-continue' : 'allow');
  expect(JSON.stringify(agreed.returned)).toContain(row.contains ?? '');
  if (row.env?.CC_SAFETY_NET_DEBUG === '1') {
    expect(agreed.stderr[0]).toBe(
      `CC Safety Net debug: amp tool.call analysis failed: ${ANALYZER_FAILURE}`,
    );
  }
  if (row.breaks === 'secret-scan' && row.blocked) {
    expect(JSON.stringify(agreed.returned)).not.toContain('Command:');
    expect(JSON.stringify(agreed.returned)).toContain('failed closed');
  }
  if (row.name === 'a directory outside the workspace') {
    expect(agreed.entries[0]?.entry).toMatchObject({
      decision: 'allow',
      agent: 'amp',
      command: 'git status',
      cwd: realpathSync(fixture.outside),
    });
  }
});

test('an API that throws is answered in Amp form instead of escaping the handler', async () => {
  const hostile = {
    get system(): { workspaceRoot: null } {
      throw new Error(API_FAILURE);
    },
    helpers: createFakeAmp(fixture, undefined).helpers,
  };
  await expectUnexpectedErrorAnswered(
    (env) =>
      captureInProcessCall(fixture, env, () => portedHandler({})(shell('git status'), hostile)),
    {
      allow: { action: 'allow' },
      denial: { action: 'reject-and-continue', message: formatDenial(createFailedClosedDenial()) },
      failure: API_FAILURE,
      audited: true,
    },
  );
});
