import { describe, expect, spyOn, test } from 'bun:test';
import { join } from 'node:path';
import { withEnv } from '../helpers';
import { clearAuditLogs, readAuditEntries } from './hook-capture';
import { BLOCK_ON_HOOK_FAILURE, type HookFixture, hostEnv } from './hook-hosts';

export async function captureInProcessCall<T>(
  fixture: HookFixture,
  env: Record<string, string | undefined>,
  call: () => T | Promise<T>,
) {
  const auditHome = auditHomeFor(fixture);
  clearAuditLogs(auditHome);
  const stderr: string[] = [];
  const spy = spyOn(console, 'error').mockImplementation((...parts: unknown[]) => {
    stderr.push(parts.map(String).join(' '));
  });
  const scope = {
    ...hostEnv(fixture, auditHome),
    CC_SAFETY_NET_AUDIT_SCOPE: undefined,
    CC_SAFETY_NET_DEBUG: undefined,
    ...env,
  };
  try {
    const returned = await withEnv(scope, call);
    return { returned, thrown: undefined, stderr, entries: readAuditEntries(auditHome) };
  } catch (error) {
    const thrown = error instanceof Error ? error.message : String(error);
    return { returned: undefined, thrown, stderr, entries: readAuditEntries(auditHome) };
  } finally {
    spy.mockRestore();
  }
}

export function auditHomeFor(fixture: HookFixture): string {
  return join(fixture.root, 'audit-ported');
}

export function describeDifferential<Row extends { name: string }, Outcome>(
  title: string,
  rows: readonly Row[],
  run: (row: Row) => Promise<Outcome>,
  check: (row: Row, outcome: Outcome) => void,
): void {
  describe(title, () => {
    for (const row of rows) {
      test(row.name, async () => {
        check(row, await run(row));
      });
    }
  });
}

const FAIL_OPEN_NOTICE =
  /^CC Safety Net: could not check this tool call \(.+\); allowing it\. Set CC_SAFETY_NET_BLOCK_ON_HOOK_FAILURE=1 to block instead\.$/;

const BLOCKING = { [BLOCK_ON_HOOK_FAILURE]: '1' };

type CapturedCall = {
  returned: unknown;
  stderr: string[];
  entries: { entry: Record<string, unknown> }[];
};

export const hostOutcome = {
  blockedAndLogged: { blocked: true, lines: 1 },
  allowedAndLogged: { blocked: false, lines: 1 },
  blockedWithoutLog: { blocked: true, lines: 0 },
  allowedWithoutLog: { blocked: false, lines: 0 },
} as const;

export type HostCallRow = {
  name: string;
  env?: Record<string, string | undefined>;
  contains?: string;
  blocked: boolean;
  lines: number;
  failsOpen?: true;
  blocksInBothModes?: true;
};

export function describeHostCalls<Row extends HostCallRow, Outcome extends CapturedCall>(
  title: string,
  rows: readonly Row[],
  run: (row: Row) => Promise<Outcome>,
  check: (row: Row, outcome: Outcome) => void,
): void {
  const expanded = rows.flatMap((row) => {
    const blocking = {
      ...row,
      name: `${row.name} with ${BLOCK_ON_HOOK_FAILURE}=1`,
      env: { ...row.env, ...BLOCKING },
      failsOpen: undefined,
    };
    if (row.failsOpen) return [{ ...row, blocked: false, contains: undefined }, blocking];
    return row.blocksInBothModes ? [row, blocking] : [row];
  });
  describeDifferential(title, expanded, run, (row, outcome) => {
    check(row, outcome);
    expect(outcome.stderr.some((line) => FAIL_OPEN_NOTICE.test(line))).toBe(row.failsOpen === true);
    if (!row.failsOpen) return;
    expect(outcome.stderr.at(-1)).toMatch(FAIL_OPEN_NOTICE);
    for (const { entry } of outcome.entries) {
      expect(entry.decision).toBe('allow');
      expect(entry.ruleId).toMatch(/^(analysis\.failed-closed|cwd\.session-)/);
    }
  });
}

export async function expectUnexpectedErrorAnswered(
  call: (env: Record<string, string | undefined>) => Promise<CapturedCall>,
  expected: { allow: unknown; denial: unknown; failure: string; audited: boolean },
): Promise<void> {
  const allowed = await call({});
  const blocked = await call(BLOCKING);
  for (const outcome of [allowed, blocked]) {
    expect(outcome.stderr[0]).toStartWith('CC Safety Net error:');
    expect(outcome.stderr[0]).toContain(expected.failure);
  }
  expect(allowed.returned).toStrictEqual(expected.allow);
  expect(allowed.stderr).toHaveLength(2);
  expect(allowed.stderr[1]).toMatch(FAIL_OPEN_NOTICE);
  expect(blocked.returned).toStrictEqual(expected.denial);
  expect(blocked.stderr).toHaveLength(1);
  expect(allowed.entries.map(({ entry }) => entry.decision)).toEqual(
    expected.audited ? ['allow'] : [],
  );
  expect(blocked.entries.map(({ entry }) => entry.decision)).toEqual(
    expected.audited ? ['deny'] : [],
  );
}
