import { afterEach, beforeEach, expect, test } from 'bun:test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCwdDenial } from '@/core/denial';
import {
  createCCSafetyNetPlugin as portedCreate,
  normalizeOpenCodeWindowsWorkdir as portedNormalizeWorkdir,
  resolveOpenCodeShellRoute as portedShellRoute,
} from '@/hosts/opencode/plugin';
import { withEnv } from '../../helpers';
import { readAuditEntries } from '../../helpers/hook-capture';
import {
  createHookFixture,
  declareRemoteAndPlainCommandTools,
  type HookFixture,
} from '../../helpers/hook-hosts';
import {
  auditHomeFor,
  captureInProcessCall,
  describeHostCalls,
  type HostCallRow,
  expectUnexpectedErrorAnswered,
} from '../../helpers/in-process';

const SESSION = 'opencode-1';
const POLICY_FAILURE = 'boom';
const ANALYZER_FAILURE = 'injected analyzer failure';
const MALFORMED_RULE = 'Rule: tool-call.malformed';
const cwdReason = (directory: 'session' | 'requested') =>
  createCwdDenial({ directory, problem: 'unusable', cwd: '' }).reason;

type Row = HostCallRow & {
  tool?: string;
  args: (fixture: HookFixture) => unknown;
  directory?: (fixture: HookFixture) => string;
  shell?: string;
  breaks?: 'analyzer' | 'policy';
};

const failingAnalyzer = (): never => {
  throw new Error(ANALYZER_FAILURE);
};

const failingPolicyLoad = (): never => {
  throw new Error(POLICY_FAILURE);
};

const ROWS: readonly Row[] = [
  {
    name: 'a destructive command',
    args: () => ({ command: 'git push --force origin main' }),
    contains: 'BLOCKED by CC Safety Net',
    blocked: true,
    lines: 1,
  },
  {
    name: 'a safe command recorded as an allow',
    args: () => ({ command: 'git status' }),
    blocked: false,
    lines: 1,
  },
  {
    name: 'a safe command under the blocked-only audit scope',
    args: () => ({ command: 'git status' }),
    env: { CC_SAFETY_NET_AUDIT_SCOPE: 'blocked' },
    blocked: false,
    lines: 0,
  },
  {
    name: 'a workdir inside the project',
    args: () => ({ command: 'git status', workdir: 'sub' }),
    blocked: false,
    lines: 1,
  },
  {
    name: 'a workdir outside the project',
    args: (fixture) => ({ command: 'git status', workdir: fixture.outside }),
    blocked: false,
    lines: 1,
  },
  {
    name: 'a workdir that does not exist',
    blocksInBothModes: true,
    args: () => ({ command: 'git status', workdir: 'missing' }),
    contains: cwdReason('requested'),
    blocked: true,
    lines: 1,
  },
  {
    name: 'a ~ workdir stays project-relative on v1',
    args: () => ({ command: 'git status', workdir: '~' }),
    contains: cwdReason('requested'),
    blocked: true,
    lines: 1,
  },
  {
    name: 'a blank workdir',
    args: () => ({ command: 'git status', workdir: '' }),
    contains: MALFORMED_RULE,
    blocked: true,
    lines: 1,
  },
  {
    name: 'a bash call with a blank command',
    blocksInBothModes: true,
    args: () => ({ command: '   ' }),
    contains: MALFORMED_RULE,
    blocked: true,
    lines: 1,
  },
  {
    name: 'a bash call without a command',
    args: () => ({}),
    contains: MALFORMED_RULE,
    blocked: true,
    lines: 1,
  },
  {
    name: 'a call without a tool name',
    tool: '',
    args: () => ({ command: 'git status' }),
    contains: MALFORMED_RULE,
    blocked: true,
    lines: 1,
  },
  {
    name: 'a tool input whose command is an accessor',
    blocksInBothModes: true,
    args: () => Object.defineProperty({}, 'command', { get: () => 'git status', enumerable: true }),
    contains: 'Rule: analysis.failed-closed',
    blocked: true,
    lines: 1,
  },
  {
    name: 'a project directory that is a regular file',
    failsOpen: true,
    args: () => ({ command: 'git status' }),
    directory: (fixture) => fixture.file,
    contains: cwdReason('session'),
    blocked: true,
    lines: 1,
  },
  {
    name: 'a project directory that no longer exists',
    failsOpen: true,
    args: () => ({ command: 'git status' }),
    directory: (fixture) => fixture.missing,
    contains: cwdReason('session'),
    blocked: true,
    lines: 1,
  },
  {
    name: 'a read of a file in the project',
    tool: 'read',
    args: () => ({ filePath: 'README.md' }),
    blocked: false,
    lines: 0,
  },
  {
    name: 'a read of a private key',
    tool: 'read',
    args: (fixture) => ({ filePath: join(fixture.home, '.ssh', 'id_rsa') }),
    contains: 'Rule: secret.home.ssh',
    blocked: true,
    lines: 1,
  },
  {
    name: 'an analyzer that fails',
    failsOpen: true,
    args: () => ({ command: 'echo analyzed' }),
    breaks: 'analyzer',
    contains: 'Command: echo analyzed',
    blocked: true,
    lines: 1,
  },
  {
    name: 'a policy load that fails',
    failsOpen: true,
    args: () => ({ command: 'git status' }),
    breaks: 'policy',
    contains: POLICY_FAILURE,
    blocked: true,
    lines: 1,
  },
  {
    name: 'a PowerShell command under a pwsh shell',
    args: () => ({ command: 'Remove-Item -Recurse -Force C:\\' }),
    shell: 'pwsh',
    contains: 'BLOCKED by CC Safety Net',
    blocked: true,
    lines: 1,
  },
];

const WINDOWS_WORKDIRS = [
  ['/c:/x', 'C:/x'],
  ['/c/x', 'C:/x'],
  ['/cygdrive/d/y', 'D:/y'],
  ['/mnt/e/z', 'E:/z'],
  ['/tmp', '/tmp'],
  ['rel', 'rel'],
] as const;

const SHELL_ROUTES = [
  [undefined, 'linux', undefined, 'auto'],
  [undefined, 'win32', undefined, 'powershell'],
  [undefined, 'win32', '/usr/bin/bash', 'posix'],
  [undefined, 'win32', 'C:\\Program Files\\Git\\bin\\bash.exe', 'posix'],
  [undefined, 'win32', '/usr/bin/fish', 'powershell'],
  [undefined, 'win32', 'nu.exe', 'powershell'],
  [undefined, 'win32', ' ', 'powershell'],
  ['/bin/zsh', 'linux', undefined, 'posix'],
  ['C:\\x\\pwsh.exe', 'win32', undefined, 'powershell'],
  ['C:\\x\\cmd.exe', 'win32', undefined, 'auto'],
  ['fish', 'linux', undefined, 'posix'],
  ['', 'linux', '/bin/bash', 'auto'],
] as const;

let fixture: HookFixture;

beforeEach(() => {
  fixture = createHookFixture('next-opencode-');
});

afterEach(() => {
  fixture.remove();
});

function dependenciesFor(row: Row) {
  if (row.breaks === 'analyzer') return { analyzeCommand: failingAnalyzer };
  return row.breaks === 'policy' ? { loadPolicySnapshot: failingPolicyLoad } : {};
}

function createPlugin(row: Row, homeDir?: string) {
  return portedCreate(dependenciesFor(row))({
    directory: (row.directory ?? ((current: HookFixture) => current.project))(fixture),
    homeDir,
    worktree: fixture.project,
    client: {},
    $: () => {},
  } as never);
}

async function callToolExecuteBefore(row: Row, homeDir?: string) {
  const plugin = await createPlugin(row, homeDir);
  if (row.shell !== undefined) await plugin.config({ shell: row.shell } as never);
  return plugin['tool.execute.before'](
    { tool: row.tool ?? 'bash', sessionID: SESSION, callID: 'c1' } as never,
    { args: row.args(fixture) } as never,
  );
}

function runSide(row: Row) {
  return captureInProcessCall(fixture, row.env ?? {}, () => callToolExecuteBefore(row));
}

describeHostCalls('one OpenCode tool call through both plugins', ROWS, runSide, (row, agreed) => {
  expect(agreed.entries).toHaveLength(row.lines);
  expect(agreed.thrown ?? '').toContain(row.contains ?? '');
  expect(agreed.thrown === undefined).toBe(!row.blocked);
});

test('the config hook adds the builtin command without dropping the host own', async () => {
  const config: Record<string, unknown> = { command: { own: { template: 'x' } } };
  const plugin = await createPlugin(ROWS[0] as Row);
  await plugin.config(config as never);
  const ported = config.command;

  expect(Object.keys(ported as Record<string, unknown>)).toStrictEqual(['cc-safety-net', 'own']);
  expect(ported).toEqual({
    'cc-safety-net': {
      description: 'Operate CC Safety Net: explain blocks, rules, integrations, diagnostics',
      template: expect.stringMatching(/^# CC Safety Net/),
    },
    own: { template: 'x' },
  });
});

test('the shell route and the Windows workdir resolve the same way on both sides', () => {
  withEnv({ SHELL: undefined }, () => {
    for (const [shell, platform, environmentShell, route] of SHELL_ROUTES) {
      expect(portedShellRoute(shell, platform, environmentShell)).toBe(route);
    }
  });

  for (const [workdir, resolved] of WINDOWS_WORKDIRS) {
    expect(portedNormalizeWorkdir(workdir)).toBe(resolved);
  }
});

test('a homeDir input is the ported policy home, so a policy under it decides', async () => {
  const homeDir = join(fixture.root, 'opencode-policy-home');
  mkdirSync(join(homeDir, '.cc-safety-net'), { recursive: true });
  writeFileSync(
    join(homeDir, '.cc-safety-net', 'policy.json'),
    JSON.stringify({
      version: 1,
      destructive_command_protection: { overrides: { 'git.reset-hard': 'off' } },
    }),
  );
  const row = {
    name: 'a rule the policy turns off',
    args: () => ({ command: 'git reset --hard HEAD~1' }),
    blocked: true,
    lines: 1,
  } satisfies Row;
  const ported = await captureInProcessCall(fixture, { CC_SAFETY_NET_HOME: undefined }, () =>
    callToolExecuteBefore(row, homeDir),
  );
  expect(ported.thrown).toBeUndefined();
  expect(ported.entries[0]?.entry).toMatchObject({ decision: 'allow' });
  expect(ported.entries[0]?.entry).not.toHaveProperty('configFallback');
});

test('a homeDir input steers the shipped audit tree and the environment steers the ported one', async () => {
  const row = ROWS[0] as Row;
  const homeDir = join(fixture.root, 'opencode-home');
  const ported = await captureInProcessCall(fixture, {}, () => callToolExecuteBefore(row, homeDir));

  expect(ported.entries.map((line) => line.entry.ruleId)).toEqual(['git.push-force']);
  expect(readAuditEntries(auditHomeFor(fixture))).toHaveLength(1);
  expect(readAuditEntries(homeDir)).toStrictEqual([]);
});

test('a tool declared without a cwd argument is not refused for a remote workdir', async () => {
  declareRemoteAndPlainCommandTools(fixture);
  const call = (tool: string, command: string) =>
    captureInProcessCall(fixture, {}, () =>
      callToolExecuteBefore({
        name: tool,
        tool,
        args: () => ({ command, workdir: '/sdcard/Download' }),
        blocked: false,
        lines: 0,
      }),
    );
  const listed = await call('phone_shell', 'ls');
  const deleted = await call('phone_shell', 'rm -rf /sdcard/DCIM');
  const plain = await call('ops_shell', 'ls');

  expect(listed.thrown).toBeUndefined();
  expect(deleted.thrown).toContain('Rule: rm.recursive-force-outside-cwd');
  expect(plain.thrown).toContain(cwdReason('requested'));
});

test('a host whose shell setting throws is answered instead of escaping the plugin', async () => {
  const plugin = await createPlugin(ROWS[0] as Row);
  await plugin.config(
    Object.defineProperty({}, 'shell', {
      get: () => {
        throw new Error(POLICY_FAILURE);
      },
    }) as never,
  );
  await expectUnexpectedErrorAnswered(
    async (env) => {
      const outcome = await captureInProcessCall(fixture, env, () =>
        plugin['tool.execute.before'](
          { tool: 'bash', sessionID: SESSION, callID: 'c1' } as never,
          { args: { command: 'git status' } } as never,
        ),
      );
      return { ...outcome, returned: outcome.thrown };
    },
    { allow: undefined, denial: POLICY_FAILURE, failure: POLICY_FAILURE, audited: true },
  );
});
