import { afterEach, describe, expect, spyOn, test } from 'bun:test';
import { join } from 'node:path';
import * as native from '@/hosts/install/native';
import { createFakeBin, type FakeScriptEntry } from '../../helpers/fake-bin';
import { writeTree } from '../../helpers/fixture-tree';
import {
  createTempRoot,
  describeAsyncOutcome,
  removeTempRoots,
  withProcessEnv,
} from '../../helpers/temp-home';

const SCRIPT: readonly FakeScriptEntry[] = [
  { command: 'tool', args: ['go'], stdout: 'out\n', stderr: 'err\n' },
  { command: 'tool', args: ['fail'], stdout: 'out', stderr: 'err', exit: 2 },
  { command: 'tool', args: ['slow'], delayMs: 2000 },
  { command: 'tool', args: ['gone'], stderr: 'nothing to remove', exit: 3 },
  { command: 'other', args: ['ok'], stdout: 'second\n' },
];

async function withNativeCommands<T>(run: () => Promise<T>) {
  const bin = createFakeBin(join(createTempRoot('next-native-'), 'ported'), SCRIPT);
  const value = await withProcessEnv(bin.env, run);
  return { value, calls: bin.readLog().map((line) => line.split('\t')[0]) };
}

afterEach(removeTempRoots);

describe('running a host CLI', () => {
  test('merges both streams, or narrows the success value to stdout on request', async () => {
    const observed = await withNativeCommands(async () => ({
      merged: await native.runNativeCommand(['tool', 'go']),
      stdoutOnly: await native.runNativeCommand(['tool', 'go'], { stdoutOnly: true }),
    }));
    expect(observed.value).toEqual({ merged: 'out\n\nerr\n', stdoutOnly: 'out\n' });
    expect(observed.calls).toEqual(['tool go', 'tool go']);
  });

  test('reports the exit status and everything the command printed', async () => {
    const observed = await withNativeCommands(() =>
      describeAsyncOutcome(() => native.runNativeCommand(['tool', 'fail'])),
    );
    expect(observed.value).toEqual({
      kind: 'threw',
      message: 'Failed to run tool fail (exit 2).\nout\nerr',
    });
    expect(observed.calls).toEqual(['tool fail']);
  });

  test('reports a command that is not on PATH as a spawn failure', async () => {
    const observed = await withNativeCommands(() =>
      describeAsyncOutcome(() => native.runNativeCommand(['nope', '--x'])),
    );
    expect(observed.value.kind === 'threw' && observed.value.message).toStartWith(
      'Failed to run nope --x.\n',
    );
  });

  test('gives up on a stalled command after the timeout it was given', async () => {
    const observed = await withNativeCommands(() =>
      describeAsyncOutcome(() => native.runNativeCommand(['tool', 'slow'], { timeoutMs: 200 })),
    );
    expect(observed.value).toEqual({
      kind: 'threw',
      message: 'Failed to run tool slow.\nTimed out after 200ms.',
    });
    expect(observed.calls).toEqual(['tool slow']);
  });

  test('runs a list of commands one after the other', async () => {
    const observed = await withNativeCommands(() =>
      native.runNativeCommands([
        ['tool', 'go'],
        ['other', 'ok'],
      ]),
    );
    expect(observed.value).toBeUndefined();
    expect(observed.calls).toEqual(['tool go', 'other ok']);
  });

  test('warns about a failed cleanup command and keeps going', async () => {
    const observed = await withNativeCommands(async () => {
      const warnings: string[] = [];
      const warn = spyOn(console, 'warn').mockImplementation((message: unknown) => {
        warnings.push(String(message));
      });
      await native.runNativeCleanupCommands([
        ['tool', 'gone'],
        ['tool', 'go'],
      ]);
      warn.mockRestore();
      return warnings;
    });
    expect(observed.value).toEqual(['Failed to run tool gone (exit 3).\nnothing to remove']);
    expect(observed.calls).toEqual(['tool gone', 'tool go']);
  });
});

describe('a Windows cmd shim under a path with a space', () => {
  test.skipIf(process.platform !== 'win32')('runs with its arguments intact', async () => {
    const root = createTempRoot('spawn-');
    writeTree(root, { 'DeepSeek Harness/dsh.cmd': '@echo off\r\necho ran [%~1] [%~2]\r\n' });
    const shim = join(root, 'DeepSeek Harness', 'dsh.cmd');
    expect((await native.runNativeCommand([shim, 'a b', 'c@1.0'])).trim()).toBe(
      'ran [a b] [c@1.0]',
    );
  });
});
