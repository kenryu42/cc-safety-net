import { afterAll, describe, expect, test } from 'bun:test';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { createSpawnEnv } from '../helpers';
import { clearAuditLogs, readAuditEntries } from '../helpers/hook-capture';
import {
  createHookFixture,
  HOOK_HOSTS,
  type HookHost,
  type HookRow,
  hostEnv,
} from '../helpers/hook-hosts';

const REPO_ROOT = join(import.meta.dir, '..', '..');
const PORTED = 'src/entries/bin.ts';
const CLAUDE_DENIAL = 'a denied command';
const SPAWNED = new Set([CLAUDE_DENIAL, 'an allowed command', 'a payload that is not JSON']);

const fixture = createHookFixture('bin-');
const auditHome = join(fixture.home, 'audit-ported');

afterAll(() => {
  fixture.remove();
});

function runEntry(argv: readonly string[], row: HookRow, runner = ['run', PORTED]) {
  clearAuditLogs(auditHome);
  const env = { ...hostEnv(fixture, auditHome), ...row.env };
  const defined = Object.fromEntries(
    Object.entries(env).flatMap(([name, value]) =>
      value === undefined ? [] : [[name, value] as const],
    ),
  );
  const result = spawnSync(process.execPath, [...runner, ...argv], {
    cwd: REPO_ROOT,
    input: row.stdin,
    encoding: 'utf-8',
    maxBuffer: 32 * 1024 * 1024,
    env: Object.fromEntries(
      Object.entries(createSpawnEnv(defined)).filter(
        ([name]) => !Object.hasOwn(env, name) || Object.hasOwn(defined, name),
      ),
    ),
  });
  return {
    stdout: result.stdout === '' ? [] : result.stdout.trimEnd().split('\n'),
    exitCode: result.status,
    stderr: result.stderr
      .replace(/(CC Safety Net debug: [^:\n]+: )[^\n]*/, '$1')
      .split('\n')
      .filter((line) => line !== ''),
    audit: readAuditEntries(auditHome),
  };
}

const denialRow = (HOOK_HOSTS.find((host) => host.id === 'claude-code') as HookHost)
  .rows(fixture)
  .find((row) => row.name === CLAUDE_DENIAL) as HookRow;

function expectOutcome(ported: ReturnType<typeof runEntry>, expected: HookRow['expected']): void {
  expect(ported.exitCode).toBe(expected.exitCode ?? 0);
  if (expected.exitCode === undefined) expect(ported.stderr).toHaveLength(expected.stderr ?? 0);
  if (expected.exitCode !== undefined) {
    expect(ported.stderr).toEqual(
      JSON.parse(ported.stdout[0] as string)
        .hookSpecificOutput.permissionDecisionReason.split('\n')
        .filter((line: string) => line !== ''),
    );
  }
  expect(ported.audit.map((line) => line.entry.decision)).toEqual(
    expected.audit === 'none' ? [] : [expected.audit],
  );
  if (expected.ruleId !== undefined) expect(ported.audit[0]?.entry.ruleId).toBe(expected.ruleId);
  if (expected.document === 'none') {
    expect(ported.stdout).toEqual([]);
    return;
  }
  expect(ported.stdout).toHaveLength(1);
  expect((ported.stdout[0] as string).includes('BLOCKED by CC Safety Net')).toBe(
    expected.document === 'deny',
  );
}

for (const host of HOOK_HOSTS) {
  describe(`hook ${host.flag}`, () => {
    for (const row of host.rows(fixture).filter((row) => SPAWNED.has(row.name))) {
      test(
        row.name,
        () => {
          expectOutcome(runEntry(['hook', host.flag], row), row.expected);
        },
        60_000,
      );
    }
  });
}

describe('flag resolution', () => {
  for (const argv of [
    ['hook', '--claude-code'],
    ['Hook', '--claude-code'],
    ['--claude-code'],
    ['-cc'],
  ]) {
    test(`\`${argv.join(' ')}\` runs the Claude Code hook`, () => {
      expectOutcome(runEntry(argv, denialRow), denialRow.expected);
    }, 60_000);
  }

  for (const argv of [['hook'], ['hook', '--cursor', '--kimi-code']]) {
    test(`\`${argv.join(' ')}\` names no integration`, () => {
      const ported = runEntry(argv, denialRow);
      expect(ported.stdout).toEqual([]);
      expect(ported.audit).toEqual([]);
      expect(ported.exitCode).toBe(1);
    }, 60_000);
  }
});

describe('a hook that fails outside every handler', () => {
  const closedStdout = [
    '-e',
    `console.log = () => { throw new Error('stdout is closed'); }; process.argv.splice(1, 0, 'bin'); await import(${JSON.stringify(join(REPO_ROOT, PORTED))});`,
  ];
  const cursorRow = (env: Record<string, string> = {}) => ({
    ...((HOOK_HOSTS.find((host) => host.id === 'cursor') as HookHost)
      .rows(fixture)
      .find((row) => row.name === 'an allowed command') as HookRow),
    env,
  });

  test('exits 0 and says the call was allowed', () => {
    const ported = runEntry(['hook', '--cursor'], cursorRow(), closedStdout);
    expect(ported.exitCode).toBe(0);
    expect(ported.stdout).toEqual([]);
    expect(ported.stderr.at(-1)).toBe(
      'CC Safety Net: could not check this tool call (an unexpected error); allowing it. Set CC_SAFETY_NET_BLOCK_ON_HOOK_FAILURE=1 to block instead.',
    );
  }, 60_000);

  test('exits 2 with the reason on stderr when blocking on hook failure is on', () => {
    const ported = runEntry(
      ['hook', '--cursor'],
      cursorRow({ CC_SAFETY_NET_BLOCK_ON_HOOK_FAILURE: '1' }),
      closedStdout,
    );
    expect(ported.exitCode).toBe(2);
    expect(ported.stdout).toEqual([]);
    expect(ported.stderr).toContain('BLOCKED by CC Safety Net');
    expect(ported.stderr).toContain('Rule: analysis.failed-closed');
  }, 60_000);

  test('another subcommand still exits 1', () => {
    const ported = runEntry(['status'], cursorRow(), closedStdout);
    expect(ported.exitCode).toBe(1);
    expect(ported.stderr[0]).toStartWith('CC Safety Net error:');
  }, 60_000);
});
