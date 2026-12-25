import { afterAll, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createCwdDenial } from '@/core/denial';
import { type CheckCommandResult, checkCommand as portedCheckCommand } from '@/entries/api';
import { withEnv } from '../helpers';
import { createHookFixture, hostEnv } from '../helpers/hook-hosts';
import { describeDifferential } from '../helpers/in-process';

type Outcome = { returned: CheckCommandResult } | { thrown: string };

type Row = {
  name: string;
  input: unknown;
  env?: Record<string, string>;
  expected: Outcome;
};

const fixture = createHookFixture('next-api-');
const scope = hostEnv(fixture, join(fixture.home, 'audit'));

afterAll(() => {
  fixture.remove();
});

function denied(ruleId: string, reason: string): Outcome {
  return { returned: { kind: 'deny', reason, ruleId } };
}

const unusableCwd = denied(
  'cwd.requested-unusable',
  createCwdDenial({ directory: 'requested', problem: 'unusable', cwd: '' }).reason,
);
const allowed: Outcome = { returned: { kind: 'allow' } };

const ROWS: readonly Row[] = [
  {
    name: 'a null input',
    input: null,
    expected: { thrown: 'TypeError: checkCommand requires an input object with command and cwd' },
  },
  {
    name: 'an input that is a string',
    input: 'x',
    expected: { thrown: 'TypeError: checkCommand requires an input object with command and cwd' },
  },
  {
    name: 'an input with no command at all',
    input: {},
    expected: { thrown: 'TypeError: command must be a non-empty string' },
  },
  {
    name: 'a blank command',
    input: { command: '', cwd: fixture.project },
    expected: { thrown: 'TypeError: command must be a non-empty string' },
  },
  {
    name: 'a relative cwd',
    input: { command: 'ls', cwd: 'relative' },
    expected: { thrown: 'TypeError: cwd must be an absolute directory path' },
  },
  {
    name: 'an empty cwd',
    input: { command: 'ls', cwd: '' },
    expected: { thrown: 'TypeError: cwd must be an absolute directory path' },
  },
  {
    name: 'a cwd that is a regular file',
    input: { command: 'ls', cwd: fixture.file },
    expected: unusableCwd,
  },
  {
    name: 'a cwd that does not exist',
    input: { command: 'ls', cwd: join(fixture.root, 'missing') },
    expected: unusableCwd,
  },
  {
    name: 'an allowed command',
    input: { command: 'git status', cwd: fixture.project },
    expected: allowed,
  },
  {
    name: 'a delete that reaches the protected policy config',
    input: { command: 'rm -rf /', cwd: fixture.project },
    expected: denied(
      'guard.policy-config',
      'This path contains the protected policy config and you must not modify or delete it.',
    ),
  },
  {
    name: 'a shell wrapper whose script is a variable',
    input: { command: 'sh -c "$CMD"', cwd: fixture.project },
    expected: denied(
      'analysis.dynamic-shell-source',
      'shell execution source cannot be verified safely. Use a literal command string or ask the user to run it manually.',
    ),
  },
  {
    name: 'an unparseable command in strict mode',
    input: { command: "echo 'unterminated", cwd: fixture.project },
    env: { CC_SAFETY_NET_STRICT: '1' },
    expected: denied(
      'analysis.strict-unparseable',
      'Command could not be safely analyzed (strict mode). Simplify the command and retry, or ask the user to verify.',
    ),
  },
  {
    name: 'a read of a private key',
    input: { command: 'cat ~/.ssh/id_rsa', cwd: fixture.project },
    expected: denied('secret.home.ssh', 'Access to a sensitive path is not allowed.'),
  },
  {
    name: 'a recursive delete from a directory the walk cannot follow',
    input: { command: 'cd .. && rm -rf build', cwd: fixture.project },
    expected: denied(
      'rm.recursive-force-outside-cwd',
      'rm -rf outside cwd is blocked. Retry deleting only explicit paths inside the current directory; escalate for anything outside it.',
    ),
  },
  {
    name: 'a cwd with a trailing separator',
    input: { command: 'git status', cwd: `${fixture.project}/` },
    expected: allowed,
  },
  {
    name: 'a cwd with a redundant segment',
    input: { command: 'git status', cwd: `${fixture.root}/./project` },
    expected: allowed,
  },
];

describeDifferential(
  'the library API answers one input the same way on both implementations',
  ROWS,
  async (row) =>
    withEnv({ ...scope, ...row.env }, () => {
      const check = portedCheckCommand as (input: unknown) => CheckCommandResult;
      try {
        return { returned: check(row.input) } satisfies Outcome;
      } catch (error) {
        return {
          thrown: `${(error as Error).name}: ${(error as Error).message}`,
        } satisfies Outcome;
      }
    }),
  (row, outcome) => {
    expect(outcome).toStrictEqual(row.expected);
  },
);

test('neither implementation wrote an audit log', () => {
  expect(existsSync(join(fixture.home, 'audit', '.cc-safety-net', 'logs'))).toBe(false);
});
