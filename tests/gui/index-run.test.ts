import { afterEach, describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import { runGuiCommand } from '@/gui/index';
import {
  createTempRoot,
  isolationEnv,
  removeTempRoots,
  withProcessEnv,
} from '../helpers/temp-home';

const URL_LINE = /http:\/\/127\.0\.0\.1:\d+\/\?token=[A-Za-z0-9_-]+/;

const serving = { exitCode: 0, log: ['CC Safety Net policy GUI: <url>'], error: [] };

type Options = Parameters<typeof runGuiCommand>[1];

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const withGuiHome = <T>(run: () => Promise<T>) => {
  const home = join(createTempRoot('gui-run-ported-'), 'home');
  return withProcessEnv(isolationEnv(home), run);
};

const capturedRun = (args: readonly string[], options: Options = {}) => {
  const log: string[] = [];
  const error: string[] = [];
  return {
    log,
    error,
    exitCode: runGuiCommand(args, {
      keepAlive: false,
      log: (message) => log.push(message),
      error: (message) => error.push(message),
      ...options,
    }),
  };
};

const settled = async (run: ReturnType<typeof capturedRun>) => ({
  exitCode: await run.exitCode,
  log: run.log.map((message) => message.replace(URL_LINE, '<url>')),
  error: run.error.map((message) => message.replace(URL_LINE, '<url>')),
});

describe('the gui command', () => {
  afterEach(removeTempRoots);

  test('prints the URL it is serving and opens nothing when told not to', async () => {
    const opened: string[] = [];
    const result = await withGuiHome(() =>
      settled(
        capturedRun(['--no-open'], {
          openBrowser: (url) => {
            opened.push(url);
          },
        }),
      ),
    );

    expect(opened).toEqual([]);

    expect(result).toStrictEqual(serving);
  });

  test('hands the URL it printed to the browser opener', async () => {
    const result = await withGuiHome(async () => {
      const opened: string[] = [];
      const run = capturedRun([], {
        openBrowser: (url) => {
          opened.push(url);
        },
      });
      const result = await settled(run);
      expect(opened).toHaveLength(1);
      expect(opened[0]).toMatch(URL_LINE);
      expect(run.log).toEqual([`CC Safety Net policy GUI: ${opened[0]}`]);
      return result;
    });

    expect(result).toStrictEqual(serving);
  });

  test('keeps the URL visible when the platform opener fails', async () => {
    const result = await withGuiHome(() =>
      settled(
        capturedRun([], {
          openBrowser: () => {
            throw new Error('no opener');
          },
        }),
      ),
    );

    expect(result).toStrictEqual({
      ...serving,
      error: ['Failed to open browser: no opener', 'Open this URL manually: <url>'],
    });
  });

  test('refuses an unknown flag before starting a listener', async () => {
    const result = await withGuiHome(() => settled(capturedRun(['--bad'])));

    expect(result).toStrictEqual({
      exitCode: 1,
      log: [],
      error: ['Unknown option for gui: --bad', 'Usage: cc-safety-net gui [--no-open]'],
    });
  });

  test('stays up until a signal ends it', async () => {
    const result = await withGuiHome(async () => {
      const run = capturedRun(['--no-open'], { keepAlive: undefined });
      while (run.log.length === 0) await pause(5);
      const beforeSignal = await Promise.race([
        run.exitCode.then(() => 'exited'),
        pause(50).then(() => 'serving'),
      ]);
      process.emit('SIGINT', 'SIGINT');
      return { ...(await settled(run)), beforeSignal };
    });

    expect(result).toStrictEqual({
      ...serving,
      beforeSignal: 'serving',
    });
  });
});
