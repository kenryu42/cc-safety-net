import { afterEach, describe, expect, test } from 'bun:test';
import { mkdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { runAmpCommand } from '@/hosts/amp/run';
import { createFakeBin, type FakeScriptEntry } from '../../helpers/fake-bin';
import { createTempRoot, removeTempRoots, withProcessEnv } from '../../helpers/temp-home';

const SCRIPT: readonly FakeScriptEntry[] = [
  { command: 'amp', args: ['plugins'], stdout: 'listed\n', stderr: 'notice\n' },
  { command: 'amp', args: ['clone'], stdout: 'partial', stderr: 'clone refused', exit: 3 },
  { command: 'git', args: ['status'], stdout: ' M cc-safety-net/index.ts\n' },
];

async function runWithFakeBin(command: readonly [string, ...string[]], workdir?: string) {
  const root = join(createTempRoot('next-amp-run-'), 'ported');
  const bin = createFakeBin(root, SCRIPT);
  const cwd = workdir === undefined ? undefined : join(root, workdir);
  if (cwd !== undefined) mkdirSync(cwd, { recursive: true });
  const result = await withProcessEnv(bin.env, () => runAmpCommand(command, cwd));
  return { result, log: bin.readLog() };
}

afterEach(removeTempRoots);

describe('running an amp or git command', () => {
  test('hands back the exit status and both streams', async () => {
    const listed = await runWithFakeBin(['amp', 'plugins', 'list']);
    expect(listed.result).toEqual({
      status: 0,
      errorCode: undefined,
      stdout: 'listed\n',
      stderr: 'notice\n',
    });
  });

  test('keeps what a failing command printed before it gave up', async () => {
    const refused = await runWithFakeBin(['amp', 'clone', 'user-plugins', '/nowhere']);
    expect(refused.result).toEqual({
      status: 3,
      errorCode: undefined,
      stdout: 'partial',
      stderr: 'clone refused',
    });
  });

  test('reports a command that is not on PATH as a spawn failure', async () => {
    const { result } = await runWithFakeBin(['cc-safety-net-absent-cli', '--version']);
    expect({ status: result.status, stdout: result.stdout }).toEqual({ status: null, stdout: '' });
    expect(result.errorCode).toBeString();
    expect(result.stderr).toContain('cc-safety-net-absent-cli');
  });

  test('runs the command in the directory it was given', async () => {
    const inCheckout = await runWithFakeBin(['git', 'status', '--porcelain'], 'checkout');
    expect(inCheckout.log).toEqual([`git status --porcelain\t<root>${sep}checkout`]);
  });
});
