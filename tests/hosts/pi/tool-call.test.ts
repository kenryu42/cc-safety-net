import { afterEach, beforeEach, expect, test } from 'bun:test';
import { mkdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCwdDenial, createFailedClosedDenial, formatDenial } from '@/core/denial';
import { createProcessEnvironment } from '@/core/environment';
import { getUserPolicyPath } from '@/core/policy/paths';
import {
  createPiToolCallHandler as portedHandler,
  withoutReadSelector,
} from '@/hosts/pi/tool-call';
import { createHookFixture, type HookFixture } from '../../helpers/hook-hosts';
import {
  captureInProcessCall,
  describeHostCalls,
  type HostCallRow,
  hostOutcome,
  expectUnexpectedErrorAnswered,
} from '../../helpers/in-process';

const SESSION = 'pi-1';
const ANALYZER_FAILURE = 'injected analyzer failure';
const SECRET_SCAN_FAILURE = 'injected secret scan failure';
const CONTEXT_FAILURE = 'injected context failure';
const MALFORMED_RULE = 'Rule: tool-call.malformed';
const SESSION_UNUSABLE = createCwdDenial({
  directory: 'session',
  problem: 'unusable',
  cwd: '',
}).reason;

type Row = HostCallRow & {
  event: (fixture: HookFixture) => unknown;
  cwd?: (fixture: HookFixture) => string;
  breaks?: 'analyzer' | 'secret-scan';
  brokenPolicy?: true;
};

const failingAnalyzer = (): never => {
  throw new Error(ANALYZER_FAILURE);
};

const failingSecretScan = (): never => {
  throw new Error(SECRET_SCAN_FAILURE);
};

const bash = (command: string) => ({ type: 'tool_call', toolName: 'bash', input: { command } });
const read = (path: string) => ({ type: 'tool_call', toolName: 'read', input: { path } });

const ROWS: readonly Row[] = [
  {
    name: 'a destructive command',
    event: () => bash('git push --force origin main'),
    contains: 'BLOCKED by CC Safety Net',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a safe command recorded as an allow',
    event: () => bash('git status'),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a safe command under the blocked-only audit scope',
    event: () => bash('git status'),
    env: { CC_SAFETY_NET_AUDIT_SCOPE: 'blocked' },
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'a bash call without a tool input',
    event: () => ({ type: 'tool_call', toolName: 'bash' }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a bash call with a blank command',
    blocksInBothModes: true,
    event: () => bash('   '),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a destructive powershell command',
    event: () => ({
      type: 'tool_call',
      toolName: 'powershell',
      input: { command: 'git reset --hard' },
    }),
    contains: 'Rule: git.reset-hard',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a read of a file in the project',
    event: () => read('README.md'),
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'a read of a private key',
    event: (fixture) => read(join(fixture.home, '.ssh', 'id_rsa')),
    contains: 'Rule: secret.home.ssh',
    ...hostOutcome.blockedAndLogged,
  },
  ...['.env:1-3', '.env:raw', '.env:raw:1-3'].map((path) => ({
    name: `a read of ${path}`,
    event: () => read(path),
    contains: 'Rule: secret.basename.env',
    ...hostOutcome.blockedAndLogged,
  })),
  {
    name: 'a read of a line range in a project file',
    event: () => read('notes.md:1-3'),
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'a read call without a tool input',
    event: () => ({ type: 'tool_call', toolName: 'read' }),
    ...hostOutcome.allowedWithoutLog,
  },
  { name: 'an event that is null', event: () => null, blocked: false, lines: 0 },
  {
    name: 'an event of another type',
    event: () => ({ type: 'other', toolName: 'bash', input: { command: 'rm -rf /' } }),
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'an event without a tool name',
    event: () => ({ type: 'tool_call', toolName: '', input: { command: 'git status' } }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a context directory that is a regular file',
    failsOpen: true,
    event: () => bash('git status'),
    cwd: (fixture) => fixture.file,
    contains: SESSION_UNUSABLE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a context directory that does not exist',
    failsOpen: true,
    event: () => bash('git status'),
    cwd: (fixture) => fixture.missing,
    contains: SESSION_UNUSABLE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a context without a directory',
    failsOpen: true,
    event: () => bash('git status'),
    cwd: () => '',
    contains: 'Rule: analysis.failed-closed',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an analyzer that fails on a command',
    failsOpen: true,
    event: () => bash('echo analyzed'),
    breaks: 'analyzer',
    contains: 'Command: echo analyzed',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an analyzer that fails with debug output on',
    failsOpen: true,
    event: () => bash('echo analyzed'),
    breaks: 'analyzer',
    env: { CC_SAFETY_NET_DEBUG: '1' },
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a secret scan that fails on a read',
    failsOpen: true,
    event: () => ({
      type: 'tool_call',
      toolName: 'read',
      input: { path: 'README.md', command: 'cat README.md' },
    }),
    breaks: 'secret-scan',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a user policy file that is not valid JSON',
    event: () => bash('git reset --hard HEAD~1'),
    brokenPolicy: true,
    contains: 'Config warning:',
    ...hostOutcome.blockedAndLogged,
  },
];

let fixture: HookFixture;
let rulesDir: string;

beforeEach(() => {
  fixture = createHookFixture('next-pi-');
  rulesDir = join(fixture.root, 'pi-config', 'rules');
  mkdirSync(rulesDir, { recursive: true });
  writeFileSync(getUserPolicyPath(createProcessEnvironment(), { userConfigDir: rulesDir }), '{');
});

afterEach(() => {
  fixture.remove();
});

function contextFor(row: Row) {
  return {
    cwd: (row.cwd ?? ((current: HookFixture) => current.project))(fixture),
    sessionManager: { getSessionId: () => SESSION },
  };
}

function runSide(row: Row) {
  const handler = portedHandler({
    guardDependencies:
      row.breaks === 'analyzer'
        ? { analyzeCommand: failingAnalyzer }
        : row.breaks === 'secret-scan'
          ? { findSensitiveTarget: failingSecretScan }
          : undefined,
    policyOptions: row.brokenPolicy ? { userConfigDir: rulesDir } : undefined,
  });
  return captureInProcessCall(fixture, row.env ?? {}, () =>
    handler(row.event(fixture), contextFor(row)),
  );
}

describeHostCalls('one Pi tool call through both handlers', ROWS, runSide, (row, agreed) => {
  expect(agreed.entries).toHaveLength(row.lines);
  expect(agreed.returned?.reason ?? '').toContain(row.contains ?? '');
  expect(agreed.returned === undefined).toBe(!row.blocked);
  if (row.breaks === 'secret-scan' && row.blocked) {
    expect(agreed.returned?.reason).not.toContain('Command:');
    expect(agreed.returned?.reason).toContain('failed closed');
  }
  if (row.env?.CC_SAFETY_NET_DEBUG === '1') {
    expect(agreed.stderr[0]).toBe(
      `CC Safety Net debug: pi tool_call analysis failed: ${ANALYZER_FAILURE}`,
    );
  }
  if (row.name.startsWith('a context directory that is a regular file')) {
    if (row.blocked)
      expect(agreed.returned?.reason).toContain(`Working directory: ${fixture.file}`);
    expect(agreed.entries[0]?.entry).toMatchObject({
      decision: row.blocked ? 'deny' : 'allow',
      agent: 'pi',
      cwd: fixture.file,
      ruleId: 'cwd.session-unusable',
    });
  }
});

test('a context that throws is answered in Pi form instead of escaping the handler', async () => {
  const hostile = {
    get cwd(): string {
      throw new Error(CONTEXT_FAILURE);
    },
    sessionManager: { getSessionId: () => SESSION },
  };
  await expectUnexpectedErrorAnswered(
    (env) =>
      captureInProcessCall(fixture, env, () => portedHandler({})(bash('git status'), hostile)),
    {
      allow: undefined,
      denial: { block: true, reason: formatDenial(createFailedClosedDenial()) },
      failure: CONTEXT_FAILURE,
      audited: true,
    },
  );
});

test.each([
  ['.env:5', '.env'],
  ['.env:1-3', '.env'],
  ['.env:L1-L3', '.env'],
  ['.env:1..3', '.env'],
  ['.env:5+10', '.env'],
  ['.env:5-', '.env'],
  ['.env:-20', '.env'],
  ['.env:1-3,9,-5', '.env'],
  ['.env:raw', '.env'],
  ['.env:RAW', '.env'],
  ['.env:conflicts', '.env'],
  ['.env:img', '.env'],
  ['.env:raw:1-3', '.env'],
  ['.env:1-3:raw', '.env'],
  ['.env:1-3:raw,9:raw', '.env'],
  ['.env:1-30,:-30', '.env'],
  ['.env:20:40,85:100', '.env'],
  ['sub/.env:1-3', 'sub/.env'],
  ['C:\\proj\\.env:1-3', 'C:\\proj\\.env'],
  ['C:\\proj\\a.ts', 'C:\\proj\\a.ts'],
  ['notes.md', 'notes.md'],
  ['.env:5+', '.env:5+'],
  ['.env:rawr', '.env:rawr'],
  ['.env:', '.env:'],
  [':raw', ':raw'],
])('the read selector of %s leaves %s', (path, file) => {
  expect(withoutReadSelector(path)).toBe(file);
});

test.skipIf(process.platform === 'win32')(
  'a read of an existing file whose name ends like a selector checks that file',
  async () => {
    writeFileSync(join(fixture.project, '.env'), 'SECRET=1\n');
    symlinkSync('.env', join(fixture.project, 'link:1'));
    const result = await captureInProcessCall(fixture, {}, () =>
      portedHandler({})(read('link:1'), {
        cwd: fixture.project,
        sessionManager: { getSessionId: () => SESSION },
      }),
    );
    expect(result.returned?.reason).toContain('Rule: secret.basename.env');
  },
);

test('a read of an existing secret file with a selector is blocked as that file', async () => {
  writeFileSync(join(fixture.project, '.env'), 'SECRET=1\n');
  const result = await captureInProcessCall(fixture, {}, () =>
    portedHandler({})(read('.env:1-3'), {
      cwd: fixture.project,
      sessionManager: { getSessionId: () => SESSION },
    }),
  );
  expect(result.returned?.reason).toContain('Rule: secret.basename.env');
  expect(result.returned?.reason).toContain('Command: .env');
});
