import { afterEach, describe, expect, test } from 'bun:test';
import { detect as detectQwenCode } from '@/hosts/qwen-code/detect';
import { installQwenCode, uninstallQwenCode } from '@/hosts/qwen-code/install';
import { expectRow, hostRunner } from '../../helpers/host-differential';
import { removeTempRoots } from '../../helpers/temp-home';

const SETTINGS = '.qwen/settings.json';
const SETTINGS_PATH = `<home>/${SETTINGS}`;
const OURS = {
  type: 'command',
  command: 'npx -y cc-safety-net hook --qwen-code',
  timeout: 30,
};
const OUR_ENTRY = { hooks: [OURS] };
const FOREIGN_ENTRY = {
  matcher: 'run_shell_command',
  hooks: [{ type: 'command', command: 'echo foreign' }],
};
const SIBLING = { type: 'command', command: 'echo sibling' };
const SESSION_START = [{ hooks: [{ type: 'command', command: 'echo session' }] }];
const QWEN_OWNED = {
  model: { name: 'qwen3.8-max' },
  disableAllHooks: false,
  $version: 3,
};

const settingsText = (settings: object) => `${JSON.stringify(settings, null, 2)}\n`;

const configuredAt = (configPath: string) =>
  ({
    platform: 'qwen-code',
    status: 'configured',
    method: 'hook config',
    configPath,
  }) as const;

const { row, detection } = hostRunner((environment) => ({
  install: () => installQwenCode(environment),
  detect: () => detectQwenCode({ environment, cwd: environment.home }),
  uninstall: () => uninstallQwenCode(environment),
}));

afterEach(removeTempRoots);

describe('the Qwen Code settings differential', () => {
  test.each([
    ['creates hooks-only settings', {}],
    [
      'repairs a managed hook that lost its timeout',
      {
        [SETTINGS]: settingsText({
          hooks: { PreToolUse: [{ hooks: [{ type: 'command', command: OURS.command }] }] },
        }),
      },
    ],
  ])('%s with the canonical hook', async (_name, seed) => {
    expectRow((await row(seed)).steps, {
      file: SETTINGS,
      alreadyInstalled: false,
      wrote: settingsText({ hooks: { PreToolUse: [OUR_ENTRY] } }),
      detected: configuredAt(SETTINGS_PATH),
      left: settingsText({ hooks: { PreToolUse: [] } }),
    });
  });

  test('leaves a managed hook the user set to block on failure untouched', async () => {
    const seed = settingsText({
      hooks: { PreToolUse: [{ hooks: [{ ...OURS, onFailure: 'block' }] }] },
    });

    expectRow((await row({ [SETTINGS]: seed })).steps, {
      file: SETTINGS,
      alreadyInstalled: true,
      wrote: seed,
      detected: configuredAt(SETTINGS_PATH),
      left: settingsText({ hooks: { PreToolUse: [] } }),
    });
  });

  test('keeps the failure behavior the user chose while repairing the hook', async () => {
    const seed = settingsText({
      hooks: {
        PreToolUse: [
          { matcher: 'run_shell_command', hooks: [{ ...OURS, timeout: 9, onFailure: 'block' }] },
        ],
      },
    });

    expectRow((await row({ [SETTINGS]: seed })).steps, {
      file: SETTINGS,
      alreadyInstalled: false,
      wrote: settingsText({
        hooks: { PreToolUse: [{ hooks: [{ ...OURS, onFailure: 'block' }] }] },
      }),
      detected: configuredAt(SETTINGS_PATH),
      left: settingsText({ hooks: { PreToolUse: [] } }),
    });
  });

  test('keeps the failure behavior set on a later duplicate of the hook', async () => {
    const seed = settingsText({
      hooks: { PreToolUse: [OUR_ENTRY, { hooks: [SIBLING, { ...OURS, onFailure: 'block' }] }] },
    });

    expectRow((await row({ [SETTINGS]: seed })).steps, {
      file: SETTINGS,
      alreadyInstalled: false,
      wrote: settingsText({
        hooks: {
          PreToolUse: [{ hooks: [SIBLING] }, { hooks: [{ ...OURS, onFailure: 'block' }] }],
        },
      }),
      detected: configuredAt(SETTINGS_PATH),
      left: settingsText({ hooks: { PreToolUse: [{ hooks: [SIBLING] }] } }),
    });
  });

  test('keeps the settings Qwen Code owns, other events and foreign handlers', async () => {
    const seed = settingsText({
      ...QWEN_OWNED,
      hooks: {
        disabled: ['audited-shell'],
        SessionStart: SESSION_START,
        PreToolUse: [FOREIGN_ENTRY, { hooks: [SIBLING, { ...OURS, timeout: 9 }] }],
      },
    });

    expectRow((await row({ [SETTINGS]: seed })).steps, {
      file: SETTINGS,
      alreadyInstalled: false,
      wrote: settingsText({
        ...QWEN_OWNED,
        hooks: {
          disabled: ['audited-shell'],
          SessionStart: SESSION_START,
          PreToolUse: [FOREIGN_ENTRY, { hooks: [SIBLING] }, OUR_ENTRY],
        },
      }),
      detected: configuredAt(SETTINGS_PATH),
      left: settingsText({
        ...QWEN_OWNED,
        hooks: {
          disabled: ['audited-shell'],
          SessionStart: SESSION_START,
          PreToolUse: [FOREIGN_ENTRY, { hooks: [SIBLING] }],
        },
      }),
    });
  });

  test('writes the settings file under QWEN_HOME', async () => {
    const file = 'qwen-home/settings.json';
    const seed = settingsText({ ...QWEN_OWNED, hooks: { SessionStart: SESSION_START } });

    expectRow((await row({ [file]: seed }, { QWEN_HOME: '<home>/qwen-home' })).steps, {
      file,
      alreadyInstalled: false,
      wrote: settingsText({
        ...QWEN_OWNED,
        hooks: { SessionStart: SESSION_START, PreToolUse: [OUR_ENTRY] },
      }),
      detected: configuredAt('<home>/qwen-home/settings.json'),
      left: settingsText({ ...QWEN_OWNED, hooks: { SessionStart: SESSION_START, PreToolUse: [] } }),
    });
  });
});

describe('the Qwen Code detector differential', () => {
  test('names a matcher that narrows the managed hook', async () => {
    const seed = settingsText({
      hooks: {
        PreToolUse: [
          {
            matcher: 'run_shell_command',
            hooks: [{ type: 'command', command: OURS.command, timeout: 30 }],
          },
        ],
      },
    });

    expect(await detection({ [SETTINGS]: seed })).toEqual({
      kind: 'returned',
      value: {
        ...configuredAt(SETTINGS_PATH),
        errors: ['Managed hook has a "matcher" that narrows coverage; reinstall to repair'],
      },
    });
  });

  test('reports the hook as disabled while Qwen Code runs no hooks', async () => {
    const seed = settingsText({ disableAllHooks: true, hooks: { PreToolUse: [OUR_ENTRY] } });

    expect(await detection({ [SETTINGS]: seed })).toEqual({
      kind: 'returned',
      value: {
        ...configuredAt(SETTINGS_PATH),
        status: 'disabled',
        errors: [`"disableAllHooks" is true in ${SETTINGS_PATH}, so Qwen Code runs no hooks`],
      },
    });
  });

  test('reports unparseable settings instead of calling the hook absent', async () => {
    expect(await detection({ [SETTINGS]: '{ "hooks": {' })).toEqual({
      kind: 'returned',
      value: {
        platform: 'qwen-code',
        status: 'n/a',
        configPath: SETTINGS_PATH,
        errors: [expect.stringContaining(`Failed to parse Qwen Code settings ${SETTINGS_PATH}: `)],
      },
    });
  });

  test('says nothing is installed when only Qwen Code settings or foreign hooks exist', async () => {
    const absent = {
      kind: 'returned',
      value: { platform: 'qwen-code', status: 'n/a', configPath: SETTINGS_PATH },
    } as const;

    expect(
      await detection({
        [SETTINGS]: settingsText({ ...QWEN_OWNED, hooks: { PreToolUse: [FOREIGN_ENTRY] } }),
      }),
    ).toEqual(absent);
    expect(await detection({})).toEqual(absent);
  });
});
