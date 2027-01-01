import { afterEach, expect, jest, test } from 'bun:test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { AMP_MANAGED_HEADER } from '@/hosts/amp/artifact';
import { buildOpenClawArtifactHeader } from '@/hosts/openclaw/artifact';
import type { InstallTargetChoice } from '@/hosts/install/choices';
import type { InstallTarget } from '@/hosts/install/targets';
import {
  AGY_PLUGIN_BRANCH,
  AGY_PLUGIN_BRANCH_INSTALL,
  openCodeV2Script,
  runCommandFlow as flow,
} from '../../helpers/command-flow';
import { type TreeSpec, writeTree } from '../../helpers/fixture-tree';
import { fileAt } from '../../helpers/host-differential';
import {
  CLAUDE_CURSOR_PLUGIN_SEED,
  createTempRoot,
  DEFAULT_HERMES_HOME,
  DEVIN_CONFIG,
  removeTempRoots,
} from '../../helpers/temp-home';

const TARGET_FLAGS =
  '--amp, --agy-cli, --claude-code, --codex, --cursor, --deepseek-harness, --devin, --droid, --gemini-cli, --copilot-cli, --grok-build, --hermes-agent, --kimi-code, --mistral-vibe, --omp, --openclaw, --opencode, --pi, --qwen-code, --vscode';

afterEach(removeTempRoots);

const selectCursorAndQwen = () => ({
  probeTargets: () => true,
  detectConfiguredTargets: async () => [],
  selectTargets: async () => ['cursor', 'qwen-code'] as const,
});

const verificationUrl = 'https://ccsafetynet.com/verify';

test('a terminal install links to verification once after new integrations, never on a repeat or removal', async () => {
  const result = await flow({
    invoke: ['install', 'install', 'uninstall'],
    interactive: true,
    options: selectCursorAndQwen,
  });
  expect(result.exitCode).toEqual([0, 0, 0]);
  const output = result.lines.join('\n');
  expect(output.match(/https:\/\/ccsafetynet\.com\/\S+/g)).toEqual([verificationUrl]);
  expect(output.indexOf(verificationUrl)).toBeGreaterThan(output.indexOf('Installed Qwen Code'));
  expect(output.indexOf(verificationUrl)).toBeLessThan(output.indexOf('already installed'));
});

test('instructions and partial failures do not send the user to verification', async () => {
  const manual = await flow({ invoke: 'install', interactive: true, args: ['--vscode'] });
  const failed = await flow({
    invoke: 'install',
    interactive: true,
    seed: { '.qwen': 'not a directory' },
    options: selectCursorAndQwen,
  });
  expect(manual.exitCode).toBe(0);
  expect(failed.exitCode).toBe(1);
  expect(failed.lines.join('\n')).toContain('Installed Cursor');
  expect([...manual.lines, ...failed.lines].join('\n')).not.toMatch(
    /ccsafetynet\.com\/(verify|docs\/quickstart)/,
  );
});

test('a bare non-interactive install names every target flag', async () => {
  const result = await flow({ invoke: 'install' });

  expect(result).toMatchObject({
    exitCode: 1,
    lines: [''],
    errors: [`Choose exactly one install target: ${TARGET_FLAGS}`],
  });
});

test('two targets are as unusable as none, and uninstall says uninstall', async () => {
  const result = await flow({ invoke: 'uninstall', args: ['--cursor', '--amp'] });

  expect(result).toMatchObject({
    exitCode: 1,
    errors: [`Choose exactly one uninstall target: ${TARGET_FLAGS}`],
  });
});

test('an unknown flag is reported by the parser', async () => {
  const result = await flow({ invoke: 'install', args: ['--nope'] });

  expect(result).toMatchObject({
    exitCode: 1,
    errors: ['Unknown option for install: --nope'],
  });
});

const NPX_ENTRY = '.npm/_npx/dd7a/node_modules/cc-safety-net/package.json';

const CONFIG_HOSTS = [
  { flag: '--cursor', name: 'Cursor', file: '.cursor/hooks.json' },
  { flag: '--devin', name: 'Devin CLI', file: DEVIN_CONFIG },
  { flag: '--droid', name: 'Factory Droid', file: '.factory/hooks.json' },
  { flag: '--grok-build', name: 'Grok Build', file: '.grok/hooks/cc-safety-net.json' },
  { flag: '--kimi-code', name: 'Kimi Code', file: '.kimi-code/config.toml' },
  { flag: '--mistral-vibe', name: 'Mistral Vibe', file: '.vibe/hooks.toml' },
  { flag: '--qwen-code', name: 'Qwen Code', file: '.qwen/settings.json' },
] as const;

for (const host of CONFIG_HOSTS) {
  test(`${host.name} installs, reports the second run, and uninstalls`, async () => {
    const installed = await flow({
      invoke: 'install',
      args: [host.flag],
      seed: { [NPX_ENTRY]: '{"name":"cc-safety-net"}\n' },
    });
    const written = fileAt(installed.tree, host.file);

    expect({ ...installed, tree: undefined, tmp: undefined }).toMatchObject({
      exitCode: 0,
      lines: [`Installed ${host.name} hook in <home>/${host.file}`, ''],
      errors: [],
      log: [],
    });
    expect(written).toBeString();
    expect(installed.tree.map((entry) => entry.path)).toContain('.npm/_npx');
    expect(installed.tree.map((entry) => entry.path)).not.toContain('.npm/_npx/dd7a');

    const again = await flow({
      invoke: 'install',
      args: [host.flag],
      seed: { [host.file]: written ?? '' },
    });
    expect(again.lines).toEqual([`${host.name} hook already installed in <home>/${host.file}`, '']);
    expect(fileAt(again.tree, host.file)).toBe(written);

    const removed = await flow({
      invoke: 'uninstall',
      args: [host.flag],
      seed: { [host.file]: written ?? '' },
    });
    expect(removed.lines).toEqual([`Uninstalled ${host.name} hook from <home>/${host.file}`, '']);

    const nothing = await flow({ invoke: 'uninstall', args: [host.flag] });
    expect(nothing.lines).toEqual([`${host.name} hook not installed in <home>/${host.file}`, '']);
    expect(nothing.exitCode).toBe(0);
  });
}

test('Mistral Vibe Desktop can install without a standalone CLI in an initialized VIBE_HOME', async () => {
  const result = await flow({
    invoke: 'install',
    env: { VIBE_HOME: '~/vibe-profile' },
    seed: { 'vibe-profile/config.toml': '' },
    options: () => ({
      probeTargets: () => false,
      fetchVersion: async () => null,
      selectTargets: async (_action, choices) =>
        choices.filter((choice) => choice.available).map((choice) => choice.target),
    }),
  });
  expect(result.exitCode).toBe(0);
  expect(result.lines).toContain('Installed Mistral Vibe hook in <home>/vibe-profile/hooks.toml');
  expect(fileAt(result.tree, '.vibe/hooks.toml')).toBeUndefined();
});

const vibeHooks = '.vibe/hooks.toml';
const vibeArgs = ['--mistral-vibe'];
test.each([
  '# Keep logging\n[[hooks]]\nname = "log"\ntype = "pre_tool"\ncommand = "logger"\n',
  'hooks = [{ name = "log", type = "pre_tool", command = "logger" }] # Keep logging\n',
])('Mistral Vibe preserves independent hooks and comments through removal %#', async (hooks) => {
  const result = await flow({
    invoke: ['install', 'install', 'uninstall'],
    args: vibeArgs,
    seed: { [vibeHooks]: hooks },
  });
  expect(result.exitCode).toEqual([0, 0, 0]);
  const remaining = fileAt(result.tree, vibeHooks) ?? '';
  expect(Bun.TOML.parse(remaining)).toEqual(Bun.TOML.parse(hooks));
  expect(remaining).toContain('# Keep logging');
});

test.each([
  '[[hooks]]\nname = "broken',
  'hooks = "broken"\n',
  '[[hooks]]\nname = "cc-safety-net"\ntype = "pre_tool"\ncommand = "my-hooks"\n',
  '[[hooks]]\nname = "cc-safety-net"\ntype = "pre_tool"\ncommand = "npx -y cc-safety-net hook --mistral-vibe"\nstrict = 45\n',
])('Mistral Vibe refuses to overwrite damaged or conflicting hooks %#', async (hooks) => {
  const result = await flow({ invoke: 'install', args: vibeArgs, seed: { [vibeHooks]: hooks } });
  expect(result.exitCode).toBe(1);
  expect(result.errors.join('\n')).toContain('hooks.toml');
  expect(fileAt(result.tree, vibeHooks)).toBe(hooks);
});

test('Mistral Vibe removal keeps the next hook and its comments intact', async () => {
  const retained =
    '# Keep this hook\n[[hooks]]\nname = "log"\ntype = "pre_tool"\ncommand = \'logger "# audit"\'\n';
  const result = await flow({
    invoke: 'uninstall',
    args: vibeArgs,
    seed: {
      [vibeHooks]: `[[hooks]]
name = 'cc-safety-net'
type = 'pre_tool'
strict = false
command = 'npx -y cc-safety-net hook --mistral-vibe'
${retained}`,
    },
  });
  expect(result.exitCode).toBe(0);
  expect(fileAt(result.tree, vibeHooks)).toBe(retained);
});

test('Mistral Vibe removal skips commas in comments before an inline hook separator', async () => {
  const result = await flow({
    invoke: 'uninstall',
    args: vibeArgs,
    seed: {
      [vibeHooks]: `hooks = [
  { name = "cc-safety-net", type = "pre_tool", command = "npx -y cc-safety-net hook --mistral-vibe" } # Keep logging, too
  , { name = "log", type = "pre_tool", command = "logger" }
]`,
    },
  });
  expect(result.exitCode).toBe(0);
  const remaining = fileAt(result.tree, vibeHooks) ?? '';
  expect(Bun.TOML.parse(remaining)).toEqual({
    hooks: [{ name: 'log', type: 'pre_tool', command: 'logger' }],
  });
  expect(remaining).toContain('# Keep logging, too');
});

test('a file where the config directory belongs stops the install', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--cursor'],
    seed: { '.cursor': 'not a directory\n' },
  });

  expect(result).toMatchObject({
    exitCode: 1,
    errors: ["EEXIST: file already exists, mkdir '<home>/.cursor'"],
  });
});

test('a file part-way down the config path gets the parent-path hint', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--grok-build'],
    seed: { '.grok': 'not a directory\n' },
  });

  expect(result.exitCode).toBe(1);
  expect(result.errors[0]).toEndWith('\nCheck that every parent path component is a directory.');
});

const AGY_LEGACY = '.gemini/config/hooks.json';
const AGY_PLUGIN = '.gemini/config/plugins/cc-safety-net';
const AGY_COMMAND = 'npx -y cc-safety-net hook --agy-cli';
const agyLegacyHooks = (definition: Record<string, unknown>) =>
  `${JSON.stringify(
    {
      mine: {
        PreToolUse: [{ hooks: [{ type: 'command', command: 'echo mine' }] }],
      },
      'cc-safety-net': definition,
    },
    null,
    2,
  )}\n`;
const AGY_LEGACY_SEED = agyLegacyHooks({
  PreToolUse: [{ hooks: [{ type: 'command', command: AGY_COMMAND, timeout: 30 }] }],
});
const AGY_PLUGIN_HOOKS = `${AGY_PLUGIN}/hooks.json`;
const agyPluginSeed = {
  [`${AGY_PLUGIN}/plugin.json`]: '{"name":"cc-safety-net"}\n',
  [AGY_PLUGIN_HOOKS]: `{"cc-safety-net":{"PreToolUse":[{"matcher":"*","hooks":[{"type":"command","command":"${AGY_COMMAND}"}]}]}}\n`,
};
const AGY_PLUGIN_INSTALL_LOG =
  'agy plugin install https://github.com/kenryu42/cc-safety-net/tree/plugin\t<root>';

test('Antigravity CLI installs the agy plugin from the plugin branch and retires the legacy hook entry', async () => {
  const installed = await flow({
    invoke: 'install',
    args: ['--agy-cli'],
    script: [AGY_PLUGIN_BRANCH_INSTALL],
    seedTmp: AGY_PLUGIN_BRANCH,
    seed: {
      [AGY_LEGACY]: AGY_LEGACY_SEED,
      [NPX_ENTRY]: '{"name":"cc-safety-net"}\n',
    },
  });

  expect(installed).toMatchObject({
    exitCode: 0,
    lines: [
      'Installed Antigravity CLI integration',
      'Removed the legacy Antigravity CLI hook from <home>/.gemini/config/hooks.json',
      '',
    ],
    errors: [],
    log: [AGY_PLUGIN_INSTALL_LOG],
  });
  expect(filesUnder(installed.tree, `${AGY_PLUGIN}/`)).toEqual(
    Object.fromEntries(
      Object.entries(AGY_PLUGIN_BRANCH).map(([path, content]) => [
        path.replace('agy-plugin-branch', AGY_PLUGIN),
        content,
      ]),
    ),
  );
  expect(fileAt(installed.tree, AGY_LEGACY)).toBe(agyLegacyHooks({ PreToolUse: [] }));
  expect(installed.tree.map((entry) => entry.path)).toContain('.npm/_npx/dd7a');
});

test('a failed agy plugin install keeps the legacy Antigravity CLI hook in place', async () => {
  const failed = await flow({
    invoke: 'install',
    args: ['--agy-cli'],
    script: [
      {
        command: 'agy',
        args: ['plugin', 'install', 'https://github.com/kenryu42/cc-safety-net/tree/plugin'],
        exit: 1,
        stderr: 'agy exploded\n',
      },
    ],
    seed: { [AGY_LEGACY]: AGY_LEGACY_SEED },
  });

  expect(failed.exitCode).toBe(1);
  expect(failed.errors[0]).toStartWith(
    'Failed to run agy plugin install https://github.com/kenryu42/cc-safety-net/tree/plugin ',
  );
  expect(failed.errors[0]).toEndWith('(exit 1).\nagy exploded');
  expect(fileAt(failed.tree, AGY_LEGACY)).toBe(AGY_LEGACY_SEED);
  expect(failed.tree.map((entry) => entry.path)).not.toContain(AGY_PLUGIN);
});

test('reinstalling an Antigravity CLI plugin the user disabled enables it again', async () => {
  const reinstalled = await flow({
    invoke: 'install',
    args: ['--agy-cli'],
    script: [
      AGY_PLUGIN_BRANCH_INSTALL,
      { command: 'agy', args: ['plugin', 'enable', 'cc-safety-net'] },
    ],
    seedTmp: AGY_PLUGIN_BRANCH,
    seed: {
      ...agyPluginSeed,
      '.gemini/config/config.json': '{"plugins":{"cc-safety-net":{"enabled":false}}}\n',
    },
  });

  expect(reinstalled).toMatchObject({
    exitCode: 0,
    lines: ['Updated Antigravity CLI integration', ''],
  });
  expect(reinstalled.log).toEqual([
    'agy plugin enable cc-safety-net\t<root>',
    AGY_PLUGIN_INSTALL_LOG,
  ]);
});

test.each([
  ['[]\n', 'Antigravity hooks config must be a JSON object'],
  [
    '{\n  // ours\n  "cc-safety-net": {}\n}\n',
    'Failed to parse Antigravity hooks config <home>/.gemini/config/hooks.json: ',
  ],
])(
  'Antigravity CLI uninstall refuses a legacy hook config it cannot edit: %s',
  async (seed, message) => {
    const refused = await flow({
      invoke: 'uninstall',
      args: ['--agy-cli'],
      seed: { [AGY_LEGACY]: seed },
    });

    expect(refused.exitCode).toBe(1);
    expect(refused.errors[0]).toStartWith(message);
    expect(fileAt(refused.tree, AGY_LEGACY)).toBe(seed);
  },
);

test('Antigravity CLI uninstall removes the agy plugin and the legacy hook entry', async () => {
  const removed = await flow({
    invoke: 'uninstall',
    args: ['--agy-cli'],
    script: [{ command: 'agy', args: ['plugin', 'uninstall', 'cc-safety-net'] }],
    seed: { ...agyPluginSeed, [AGY_LEGACY]: AGY_LEGACY_SEED },
  });

  expect(removed).toMatchObject({
    exitCode: 0,
    lines: ['Uninstalled Antigravity CLI integration', ''],
    log: ['agy plugin uninstall cc-safety-net\t<root>'],
  });
  expect(fileAt(removed.tree, AGY_LEGACY)).toBe(agyLegacyHooks({ PreToolUse: [] }));
});

function filesUnder(tree: readonly { path: string; content?: string }[], prefix: string) {
  return Object.fromEntries(
    tree
      .filter((entry) => entry.path.startsWith(prefix) && entry.content !== undefined)
      .map((entry) => [entry.path, entry.content ?? '']),
  );
}

test('Kimi Code offers the native plugin instead of the global hook', async () => {
  const instructions = await flow({
    invoke: 'install',
    args: ['--kimi-code'],
    options: () => ({ selectKimiInstallMethod: async () => 'plugin' as const }),
  });

  expect(instructions.exitCode).toBe(0);
  expect(instructions.lines[0]).toBe('Install CC Safety Net as a native Kimi Code plugin:');
  expect(instructions.lines).toContain(
    '  1. Start Kimi Code and run: /plugins install https://github.com/kenryu42/cc-safety-net/tree/plugin',
  );
  expect(instructions.lines.join('\n')).not.toContain('CAUTION');
  expect(instructions.tree.map((entry) => entry.path)).not.toContain('.kimi-code');

  const cancelled = await flow({
    invoke: 'install',
    args: ['--kimi-code'],
    options: () => ({ selectKimiInstallMethod: async () => null }),
  });

  expect(cancelled.lines).toEqual(['Cancelled: Kimi Code integration was not installed.', '']);
  expect(cancelled.tree.map((entry) => entry.path)).not.toContain('.kimi-code');
});

test.each([
  ['still configured', ''],
  [
    'disabled by an invalid sibling entry',
    '\n[[hooks]]\nevent = "Stop"\ncommand = "echo"\ncwd = "/tmp"\n',
  ],
])('the plugin instructions warn while the global Kimi Code hook is %s', async (_case, sibling) => {
  const configured = await flow({ invoke: 'install', args: ['--kimi-code'] });
  const seed = Object.fromEntries(
    Object.entries(filesUnder(configured.tree, '.kimi-code/')).map(([path, content]) => [
      path,
      `${content}${sibling}`,
    ]),
  );

  const caution = await flow({
    invoke: 'install',
    args: ['--kimi-code'],
    seed,
    options: () => ({ selectKimiInstallMethod: async () => 'plugin' as const }),
  });

  expect(caution.lines.join('\n')).toContain(
    'CAUTION: the global Kimi Code hook is installed and will run alongside the plugin.',
  );
  expect(filesUnder(caution.tree, '.kimi-code/')).toEqual(seed);
});

test('a Kimi Code plugin install is not taken for the global hook', async () => {
  const seed = {
    '.kimi-code/plugins/installed.json':
      '{"version":1,"plugins":[{"id":"cc-safety-net","enabled":true}]}\n',
  };
  const offered = (action: 'install' | 'uninstall') => async () => {
    const choices: InstallTargetChoice[] = [];
    await flow({
      invoke: action,
      seed,
      options: () => ({
        probeTargets: () => true,
        fetchVersion: async () => null,
        selectTargets: async (_action: string, offeredChoices: readonly InstallTargetChoice[]) => {
          choices.push(...offeredChoices);
          return null;
        },
      }),
    });
    return choices.find((choice) => choice.target === 'kimi-code');
  };

  expect(await offered('install')()).toMatchObject({ label: 'Kimi Code', available: true });
  expect(await offered('uninstall')()).toMatchObject({
    available: false,
    unavailableReason: 'not installed',
  });

  const instructions = await flow({
    invoke: 'install',
    args: ['--kimi-code'],
    seed,
    options: () => ({ selectKimiInstallMethod: async () => 'plugin' as const }),
  });
  expect(instructions.lines.join('\n')).not.toContain('CAUTION');
});

const CURSOR_AGENT_VERSION = {
  command: 'cursor-agent',
  args: ['--version'],
  stdout: '2026.10.01\n',
};
const CURSOR_PLUGIN_CACHE = '.cursor/plugins/cache/cc-safety-net';
const CURSOR_PLUGIN_VERSION = `${CURSOR_PLUGIN_CACHE}/cc-safety-net/cd9c9d896cf070aa3ae463c1da180a4839a7b21a`;
const CURSOR_MARKETPLACE_CLONE = '.cursor/plugins/marketplaces/github.com/kenryu42/cc-safety-net';
const CURSOR_PLUGIN_SEED = {
  [`${CURSOR_PLUGIN_VERSION}/.cache-complete`]: '',
  [`${CURSOR_PLUGIN_VERSION}/.cursor-plugin/plugin.json`]: '{"name":"cc-safety-net"}\n',
  [`${CURSOR_MARKETPLACE_CLONE}/cd9c9d896cf070aa3ae463c1da180a4839a7b21a/.cursor-plugin/marketplace.json`]:
    '{"name":"cc-safety-net"}\n',
};

test('Cursor installs the npx hook without calling cursor-agent even when it is on PATH', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--cursor'],
    script: [CURSOR_AGENT_VERSION],
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: ['Installed Cursor hook in <home>/.cursor/hooks.json', ''],
    errors: [],
    log: [],
  });
  expect(fileAt(result.tree, '.cursor/hooks.json')).toBeString();
});

test('Cursor uninstall removes the plugin marketplace it finds on disk', async () => {
  const removed = await flow({
    invoke: 'uninstall',
    args: ['--cursor'],
    seed: CURSOR_PLUGIN_SEED,
    script: [
      { command: 'cursor-agent', args: ['plugin', 'marketplace', 'remove', 'cc-safety-net'] },
    ],
  });

  expect(removed).toMatchObject({
    exitCode: 0,
    lines: [
      'Cursor hook not installed in <home>/.cursor/hooks.json',
      'Removed the cc-safety-net marketplace from your Cursor account.',
      'If /plugins in cursor-agent still lists CC Safety Net as installed, uninstall it there.',
      '',
    ],
    errors: [],
    log: ['cursor-agent plugin marketplace remove cc-safety-net\t<root>'],
  });
  expect(removed.tree.map((entry) => entry.path)).not.toContain(CURSOR_PLUGIN_CACHE);
  expect(removed.tree.map((entry) => entry.path)).not.toContain(CURSOR_MARKETPLACE_CLONE);

  const alreadyGone = await flow({
    invoke: 'uninstall',
    args: ['--cursor'],
    seed: CURSOR_PLUGIN_SEED,
    script: [
      {
        command: 'cursor-agent',
        args: ['plugin', 'marketplace', 'remove'],
        stderr: 'No marketplace matches "cc-safety-net". Available: cursor-public\n',
        exit: 1,
      },
    ],
  });
  expect(alreadyGone.exitCode).toBe(0);
  expect(alreadyGone.tree.map((entry) => entry.path)).not.toContain(CURSOR_PLUGIN_CACHE);

  const loggedOut = await flow({
    invoke: 'uninstall',
    args: ['--cursor'],
    seed: CURSOR_PLUGIN_SEED,
    script: [
      {
        command: 'cursor-agent',
        args: ['plugin', 'marketplace', 'remove'],
        stderr: 'Not logged in. Run `cursor-agent login` first.\n',
        exit: 1,
      },
    ],
  });
  expect(loggedOut).toMatchObject({
    exitCode: 1,
    errors: [
      'Failed to run cursor-agent plugin marketplace remove cc-safety-net (exit 1).\nNot logged in. Run `cursor-agent login` first.',
    ],
  });
  expect(fileAt(loggedOut.tree, `${CURSOR_PLUGIN_VERSION}/.cache-complete`)).toBe('');
});

test('a Cursor protected only by the native plugin gets no npx hook on update', async () => {
  const result = await flow({
    invoke: 'update',
    seed: CURSOR_PLUGIN_SEED,
    options: () => ({
      fetchVersion: async () => null,
      checkLatestVersion: async () => ({
        currentVersion: 'dev',
        latestVersion: 'dev',
        updateAvailable: false,
      }),
    }),
  });

  expect(result.exitCode).toBe(0);
  expect(result.lines.join('\n')).not.toContain('Cursor');
  expect(fileAt(result.tree, '.cursor/hooks.json')).toBeUndefined();
});

const HERMES_DIR = `${DEFAULT_HERMES_HOME}/plugins/cc-safety-net`;
const HERMES_ENABLE = 'hermes plugins enable cc-safety-net --no-allow-tool-override\t<root>';

test('Hermes Agent writes the shim and enables it through the CLI', async () => {
  const script = [{ command: 'hermes', args: ['plugins', 'enable'] }];
  const installed = await flow({ invoke: 'install', args: ['--hermes-agent'], script });

  expect(installed).toMatchObject({
    exitCode: 0,
    lines: [
      `Installed Hermes Agent plugin at <home>/${HERMES_DIR}`,
      'Restart Hermes to apply the change.',
      '',
    ],
    log: [HERMES_ENABLE],
  });
  const shim = filesUnder(installed.tree, `${HERMES_DIR}/`);
  expect(Object.keys(shim)).toEqual([`${HERMES_DIR}/__init__.py`, `${HERMES_DIR}/plugin.yaml`]);

  const enabled = await flow({
    invoke: 'install',
    args: ['--hermes-agent'],
    script,
    seed: {
      ...shim,
      [`${DEFAULT_HERMES_HOME}/config.yaml`]: 'plugins:\n  enabled:\n    - cc-safety-net\n',
    },
  });

  expect(enabled.lines).toEqual([
    `Hermes Agent plugin already installed at <home>/${HERMES_DIR}`,
    '',
  ]);
  expect(enabled.log).toEqual([HERMES_ENABLE]);
});

test('a failed Hermes disable is warned about and the files go anyway', async () => {
  const installed = await flow({
    invoke: 'install',
    args: ['--hermes-agent'],
    script: [{ command: 'hermes', args: ['plugins', 'enable'] }],
  });
  const removed = await flow({
    invoke: 'uninstall',
    args: ['--hermes-agent'],
    seed: filesUnder(installed.tree, `${HERMES_DIR}/`),
    script: [{ command: 'hermes', args: ['plugins', 'disable'], exit: 1, stderr: 'nope\n' }],
  });

  expect(removed.exitCode).toBe(0);
  expect(removed.lines).toEqual([
    `Uninstalled Hermes Agent plugin from <home>/${HERMES_DIR}`,
    'Restart Hermes to apply the change.',
    '',
  ]);
  expect(removed.warnings).toHaveLength(1);
  expect(removed.warnings[0]).toEndWith(
    '\nRemoving the plugin files anyway; cc-safety-net may still be listed in the Hermes config.',
  );
  expect(removed.tree.map((entry) => entry.path)).not.toContain(HERMES_DIR);
});

const CLAUDE_PLUGIN = 'cc-safety-net@cc-marketplace';
const CLAUDE_LEGACY = 'safety-net@cc-marketplace';
const claudeCall = (rest: string) => `claude plugin ${rest}\t<root>`;
const installedPlugins = (...ids: readonly string[]) =>
  `${JSON.stringify({ plugins: Object.fromEntries(ids.map((id) => [id, ['kenryu42/cc-marketplace']])) })}\n`;
const enabledPlugins = (enabled: boolean) =>
  `${JSON.stringify({ enabledPlugins: { [CLAUDE_PLUGIN]: enabled } })}\n`;

test('terminal verification distinguishes native installs and managed files from updates', async () => {
  const native = {
    interactive: true,
    invoke: 'install' as const,
    args: ['--claude-code'],
    script: [{ command: 'claude' }],
  };
  const added = await flow(native);
  const updated = await flow({
    ...native,
    seed: { '.claude/plugins/installed_plugins.json': installedPlugins(CLAUDE_PLUGIN) },
  });
  const managed = await flow({
    interactive: true,
    invoke: ['install', 'install'],
    args: ['--hermes-agent'],
    script: [{ command: 'hermes', args: ['plugins', 'enable'] }],
    seed: { [`${DEFAULT_HERMES_HOME}/config.yaml`]: 'plugins:\n  enabled:\n    - cc-safety-net\n' },
  });
  expect(added.exitCode).toBe(0);
  expect(updated.exitCode).toBe(0);
  expect(managed.exitCode).toEqual([0, 0]);
  expect(added.lines.join('\n')).toContain(verificationUrl);
  expect(updated.lines.join('\n')).not.toMatch(/ccsafetynet\.com\/(verify|docs\/quickstart)/);
  expect(managed.lines.filter((line) => line.includes(verificationUrl))).toHaveLength(1);
});

test('Claude Code adds the marketplace, then updates and enables what is already there', async () => {
  const script = [{ command: 'claude' }];
  const fresh = await flow({ invoke: 'install', args: ['--claude-code'], script });

  expect(fresh).toMatchObject({
    exitCode: 0,
    lines: ['Installed Claude Code integration', ''],
    log: [
      claudeCall('marketplace add kenryu42/cc-marketplace'),
      claudeCall('marketplace update cc-marketplace'),
      claudeCall(`install ${CLAUDE_PLUGIN}`),
    ].sort(),
  });

  const updated = await flow({
    invoke: 'install',
    args: ['--claude-code'],
    script,
    seed: {
      '.claude/plugins/installed_plugins.json': installedPlugins(CLAUDE_PLUGIN),
      '.claude/settings.json': enabledPlugins(true),
    },
  });

  expect(updated).toMatchObject({
    exitCode: 0,
    lines: ['Updated Claude Code integration', ''],
    log: [
      claudeCall('marketplace update cc-marketplace'),
      claudeCall(`update ${CLAUDE_PLUGIN}`),
    ].sort(),
  });

  const reEnabled = await flow({
    invoke: 'install',
    args: ['--claude-code'],
    script,
    seed: {
      '.claude/plugins/installed_plugins.json': installedPlugins(CLAUDE_PLUGIN),
      '.claude/settings.json': enabledPlugins(false),
    },
  });

  expect(reEnabled.log).toEqual(
    [
      claudeCall('marketplace update cc-marketplace'),
      claudeCall(`update ${CLAUDE_PLUGIN}`),
      claudeCall(`enable ${CLAUDE_PLUGIN}`),
    ].sort(),
  );
});

test('the pre-rename Claude Code plugin is cleaned up, and a failed cleanup only warns', async () => {
  const seed = {
    '.claude/plugins/installed_plugins.json': installedPlugins(CLAUDE_PLUGIN, CLAUDE_LEGACY),
    '.claude/settings.json': enabledPlugins(true),
  };
  const cleaned = await flow({
    invoke: 'install',
    args: ['--claude-code'],
    script: [{ command: 'claude' }],
    seed,
  });

  expect(cleaned).toMatchObject({
    exitCode: 0,
    warnings: [],
    log: [
      claudeCall('marketplace update cc-marketplace'),
      claudeCall(`update ${CLAUDE_PLUGIN}`),
      claudeCall(`uninstall ${CLAUDE_LEGACY}`),
    ].sort(),
  });

  const warned = await flow({
    invoke: 'install',
    args: ['--claude-code'],
    seed,
    script: [
      { command: 'claude', args: ['plugin', 'uninstall'], exit: 1, stderr: 'no such plugin\n' },
      { command: 'claude' },
    ],
  });

  expect(warned.exitCode).toBe(0);
  expect(warned.lines).toEqual(['Updated Claude Code integration', '']);
  expect(warned.warnings).toHaveLength(1);
  expect(warned.warnings[0]).toStartWith(`Failed to run claude plugin uninstall ${CLAUDE_LEGACY}`);
});

test('uninstalling Claude Code removes the plugin and the marketplace', async () => {
  const result = await flow({
    invoke: 'uninstall',
    args: ['--claude-code'],
    script: [{ command: 'claude' }],
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: ['Uninstalled Claude Code integration', ''],
    log: [
      claudeCall(`uninstall ${CLAUDE_PLUGIN}`),
      claudeCall('marketplace remove cc-marketplace'),
    ].sort(),
  });
});

const CODEX_TRUST =
  'Start Codex, open `/hooks`, select the cc-safety-net PreToolUse hook, and press `t` to trust it.';
const codexCall = (rest: string) => `codex plugin ${rest}\t<root>`;
const codexScript = (listOutput: string) => [
  {
    command: 'codex',
    args: ['plugin', 'list', '--marketplace', 'cc-marketplace'],
    stdout: listOutput,
  },
  { command: 'codex', args: ['plugin', 'list'], exit: 1 },
  { command: 'codex' },
];

test('Codex adds the marketplace only when its plugin list has none', async () => {
  const fresh = await flow({
    invoke: 'install',
    args: ['--codex'],
    script: codexScript('No marketplaces registered.\n'),
  });

  expect(fresh).toMatchObject({
    exitCode: 0,
    lines: ['Installed Codex integration', CODEX_TRUST, ''],
    log: [
      codexCall('list --marketplace cc-marketplace'),
      codexCall('marketplace add kenryu42/cc-marketplace'),
      codexCall(`add ${CLAUDE_PLUGIN}`),
    ].sort(),
  });

  const registered = await flow({
    invoke: 'install',
    args: ['--codex'],
    script: codexScript(
      'Marketplace `cc-marketplace`\n  cc-safety-net  https://x  not installed\n',
    ),
  });

  expect(registered.lines).toEqual(['Installed Codex integration', CODEX_TRUST, '']);
  expect(registered.log).toEqual(
    [
      codexCall('list --marketplace cc-marketplace'),
      codexCall('marketplace upgrade cc-marketplace'),
      codexCall(`add ${CLAUDE_PLUGIN}`),
    ].sort(),
  );
});

test('an installed Codex row updates, and a legacy row is removed afterwards', async () => {
  const updated = await flow({
    invoke: 'install',
    args: ['--codex'],
    script: codexScript('  cc-safety-net  https://x  installed, enabled\n'),
  });

  expect(updated.lines).toEqual(['Updated Codex integration', CODEX_TRUST, '']);

  const legacy = await flow({
    invoke: 'install',
    args: ['--codex'],
    script: codexScript(
      '  cc-safety-net  https://x  installed, enabled\n  safety-net@cc-marketplace  https://x  installed, enabled\n',
    ),
  });

  expect(legacy).toMatchObject({
    exitCode: 0,
    warnings: [],
    log: [
      codexCall('list --marketplace cc-marketplace'),
      codexCall('marketplace upgrade cc-marketplace'),
      codexCall(`add ${CLAUDE_PLUGIN}`),
      codexCall(`remove ${CLAUDE_LEGACY}`),
    ].sort(),
  });
});

test('Copilot CLI installs the plugin and flips its disabled flag in place', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--copilot-cli'],
    script: [
      { command: 'copilot', args: ['plugin', 'list'], stdout: 'No plugins installed\n' },
      { command: 'copilot', args: ['plugin', 'marketplace', 'list'], stdout: 'cc-marketplace\n' },
      { command: 'copilot' },
    ],
    seed: {
      '.copilot/settings.json': `{\n  // comment\n  "enabledPlugins": { "${CLAUDE_PLUGIN}": false }\n}\n`,
    },
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: [
      'Installed GitHub Copilot CLI integration',
      `Enabled ${CLAUDE_PLUGIN} plugin in <home>/.copilot/settings.json`,
      '',
    ],
    log: [
      'copilot plugin list\t<root>',
      'copilot plugin marketplace list\t<root>',
      'copilot plugin marketplace update cc-marketplace\t<root>',
      `copilot plugin install ${CLAUDE_PLUGIN}\t<root>`,
    ].sort(),
  });
  expect(fileAt(result.tree, '.copilot/settings.json')).toBe(
    `{\n  // comment\n  "enabledPlugins": { "${CLAUDE_PLUGIN}": true }\n}\n`,
  );
});

const GEMINI_EXTENSION = '.gemini/extensions/gemini-safety-net';
const geminiCall = (rest: string) => `gemini extensions ${rest}\t<root>`;

test('Gemini CLI installs, updates, or updates and enables its extension', async () => {
  const script = [{ command: 'gemini' }];
  const fresh = await flow({ invoke: 'install', args: ['--gemini-cli'], script });

  expect(fresh).toMatchObject({
    exitCode: 0,
    lines: ['Installed Gemini CLI integration', ''],
    log: [geminiCall('install https://github.com/kenryu42/gemini-safety-net --consent')],
  });

  const configured = await flow({
    invoke: 'install',
    args: ['--gemini-cli'],
    script,
    seed: { [`${GEMINI_EXTENSION}/gemini-extension.json`]: '{}\n' },
  });

  expect(configured.lines).toEqual(['Updated Gemini CLI integration', '']);
  expect(configured.log).toEqual([geminiCall('update gemini-safety-net')]);

  const disabled = await flow({
    invoke: 'install',
    args: ['--gemini-cli'],
    script,
    seed: {
      [`${GEMINI_EXTENSION}/gemini-extension.json`]: '{}\n',
      '.gemini/extensions/extension-enablement.json':
        '{"gemini-safety-net":{"overrides":["!*"]}}\n',
    },
  });

  expect(disabled.log).toEqual(
    [geminiCall('update gemini-safety-net'), geminiCall('enable gemini-safety-net')].sort(),
  );
});

const DSH_WEB_PROFILE = '.dsh/profiles/web/package.json';
const dshManifest = (bundles: readonly string[]) =>
  JSON.stringify({ dependencies: { 'cc-safety-net': '^2' }, dsh: { profile: { bundles } } });
const dshWebAdd = (seedDir: string) => [
  {
    command: 'npx',
    args: [
      '-y',
      '@deepseek-ai/dsh@latest',
      'plugin',
      '--profile',
      'web',
      'add',
      'cc-safety-net@dev',
    ],
    seedDir,
    seedInto: '<home>/.dsh/profiles/web',
  },
];

test('DeepSeek Harness without Desktop adds the bundle to the web profile through npx', async () => {
  const installed = await flow({
    invoke: 'install',
    args: ['--deepseek-harness'],
    seedTmp: { 'web-profile/package.json': dshManifest(['cc-safety-net']) },
    script: dshWebAdd('<root>/tmp/web-profile'),
  });
  expect(installed).toMatchObject({
    exitCode: 0,
    lines: [
      'Installed DeepSeek Harness integration',
      'Added cc-safety-net to the DeepSeek Harness web profile.',
      '',
    ],
    log: ['npx -y @deepseek-ai/dsh@latest plugin --profile web add cc-safety-net@dev\t<root>'],
  });

  const removed = await flow({
    invoke: 'uninstall',
    args: ['--deepseek-harness'],
    script: [{ command: 'npx' }],
    seed: { [DSH_WEB_PROFILE]: dshManifest(['cc-safety-net']) },
  });
  expect(removed).toMatchObject({
    exitCode: 0,
    lines: ['Uninstalled DeepSeek Harness integration', ''],
    log: ['npx -y @deepseek-ai/dsh@latest plugin --profile web remove cc-safety-net\t<root>'],
  });
});

const twoMinutesIntoTheCommand = async <T>(start: () => Promise<T>) => {
  jest.useFakeTimers();
  const pending = start();
  await Bun.spawn([process.execPath, '-e', 'setTimeout(() => {}, 500)']).exited;
  jest.advanceTimersByTime(120_001);
  jest.useRealTimers();
  return pending;
};

test('a DeepSeek Harness command still running after two minutes is left to finish', async () => {
  const installed = await twoMinutesIntoTheCommand(() =>
    flow({
      invoke: 'install',
      args: ['--deepseek-harness'],
      seedTmp: { 'web-profile/package.json': dshManifest(['cc-safety-net']) },
      script: dshWebAdd('<root>/tmp/web-profile').map((entry) => ({ ...entry, delayMs: 1200 })),
    }),
  );
  expect(installed).toMatchObject({
    exitCode: 0,
    lines: [
      'Installed DeepSeek Harness integration',
      'Added cc-safety-net to the DeepSeek Harness web profile.',
      '',
    ],
  });

  const removed = await twoMinutesIntoTheCommand(() =>
    flow({
      invoke: 'uninstall',
      args: ['--deepseek-harness'],
      script: [{ command: 'npx', delayMs: 1200 }],
      seed: { [DSH_WEB_PROFILE]: dshManifest(['cc-safety-net']) },
    }),
  );
  expect(removed).toMatchObject({
    exitCode: 0,
    lines: ['Uninstalled DeepSeek Harness integration', ''],
  });
});

test('a DeepSeek Harness install that leaves the bundle off fails instead of claiming protection', async () => {
  const installed = await flow({
    invoke: 'install',
    args: ['--deepseek-harness'],
    seedTmp: { 'web-profile/package.json': dshManifest([]) },
    script: dshWebAdd('<root>/tmp/web-profile'),
  });

  expect(installed).toMatchObject({
    exitCode: 1,
    errors: [
      'DeepSeek Harness installed cc-safety-net in the web profile but did not enable it. Enable it from the Plugins page.',
    ],
  });
});

test('Pi drops the extensions filter its settings carried', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--pi'],
    script: [{ command: 'pi' }],
    seed: {
      '.pi/agent/settings.json':
        '{"packages":[{"source":"npm:cc-safety-net","extensions":["-dist/pi/index.js"]}]}',
    },
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: [
      'Installed Pi integration',
      'Enabled npm:cc-safety-net extensions in <home>/.pi/agent/settings.json',
      '',
    ],
    log: ['pi install npm:cc-safety-net\t<root>'],
  });
  expect(fileAt(result.tree, '.pi/agent/settings.json')).toBe(
    `${JSON.stringify({ packages: [{ source: 'npm:cc-safety-net' }] }, null, 2)}\n`,
  );
});

test('Pi drops the extensions filter from the settings under PI_CODING_AGENT_DIR', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--pi'],
    script: [{ command: 'pi' }],
    env: { PI_CODING_AGENT_DIR: '<home>/pi-agent' },
    seed: {
      'pi-agent/settings.json':
        '{"packages":[{"source":"npm:cc-safety-net","extensions":["-dist/pi/index.js"]}]}',
    },
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: [
      'Installed Pi integration',
      'Enabled npm:cc-safety-net extensions in <home>/pi-agent/settings.json',
      '',
    ],
  });
  expect(fileAt(result.tree, 'pi-agent/settings.json')).toBe(
    `${JSON.stringify({ packages: [{ source: 'npm:cc-safety-net' }] }, null, 2)}\n`,
  );
});

test('Oh My Pi installs and uninstalls through the omp plugin manager', async () => {
  const result = await flow({
    invoke: ['install', 'uninstall'],
    args: ['--omp'],
    script: [{ command: 'omp' }],
  });

  expect(result).toMatchObject({
    exitCode: [0, 0],
    lines: ['Installed Oh My Pi integration', 'Uninstalled Oh My Pi integration', ''],
    log: ['omp plugin install cc-safety-net\t<root>', 'omp plugin uninstall cc-safety-net\t<root>'],
  });
});

function fixtureDir(spec: TreeSpec): string {
  const dir = join(createTempRoot('cc-safety-net-fixture-'), 'fixture');
  mkdirSync(dir, { recursive: true });
  writeTree(dir, spec);
  return dir;
}

const OPENCODE_CACHE = '.cache/opencode/packages/cc-safety-net@latest';
const opencodePackage = (body: string) =>
  fixtureDir({
    'node_modules/cc-safety-net/package.json': '{"name":"cc-safety-net","main":"index.mjs"}\n',
    'node_modules/cc-safety-net/index.mjs': body,
  });
const opencodeScript = (seedDir: string) => [
  { command: 'opencode', args: ['--version'], stdout: '1.18.29\n' },
  {
    command: 'opencode',
    args: ['plugin', '-g', '-f', 'cc-safety-net@latest'],
    seedDir,
    seedInto: `<home>/${OPENCODE_CACHE}`,
  },
];

test('OpenCode installs only when the cached plugin actually exports a factory', async () => {
  const loaded = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: opencodeScript(opencodePackage('export const CCSafetyNetPlugin = () => ({});\n')),
  });

  expect(loaded).toMatchObject({
    exitCode: 0,
    lines: ['Installed OpenCode integration', ''],
    log: ['opencode --version\t<root>', 'opencode plugin -g -f cc-safety-net@latest\t<root>'],
  });

  const inert = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: opencodeScript(opencodePackage('export const CCSafetyNetPlugin = 42;\n')),
  });

  expect(inert).toMatchObject({
    exitCode: 1,
    errors: [
      `The cached OpenCode plugin at <home>/${OPENCODE_CACHE}/node_modules/cc-safety-net/index.mjs does not export a callable CCSafetyNetPlugin, so OpenCode would load nothing and fail open.`,
    ],
  });
});

test.each([
  [
    'no package',
    { '.keep': '' },
    `The OpenCode plugin cache at <home>/${OPENCODE_CACHE}/node_modules/cc-safety-net is missing its package, so OpenCode would load nothing and fail open. Run \`opencode plugin -g -f cc-safety-net@latest\` for details.`,
  ],
  [
    'no main entry',
    { 'node_modules/cc-safety-net/package.json': '{"name":"cc-safety-net"}' },
    `The cached OpenCode plugin at <home>/${OPENCODE_CACHE}/node_modules/cc-safety-net declares no "main" entry.`,
  ],
])('OpenCode refuses an installed cache with %s', async (_case, seed, message) => {
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: opencodeScript(fixtureDir(seed)),
  });
  expect(result).toMatchObject({ exitCode: 1, errors: [message] });
});

const OPENCODE_V2_ACTIVATION_LOG = [
  'opencode api integration.list --param location[directory]=<root>\t<root>',
  'opencode api plugin.list --param location[directory]=<root>\t<root>',
];

test.each([
  ['cc-safety-net  2.4.2  cc-safety-net@latest', 0, OPENCODE_V2_ACTIVATION_LOG],
  ['-  2.4.2  cc-safety-net@latest', 1, []],
  ['cc-safety-net  2.4.2  other-package@latest', 1, []],
])('OpenCode v2 verifies the loaded plugin row %s', async (row, exitCode, activationLog) => {
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: openCodeV2Script(row),
  });
  expect(result.exitCode).toBe(exitCode);
  expect(result.log).toEqual([
    'opencode --version\t<root>',
    ...activationLog,
    'opencode plugin add cc-safety-net@latest\t<root>',
    'opencode plugin list\t<root>',
  ]);
});

test('OpenCode v2 first install does not run plugin update and succeeds', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: [
      { command: 'opencode', args: ['--version'], stdout: '2.0.19\n' },
      {
        command: 'opencode',
        args: ['plugin', 'add', 'cc-safety-net@latest'],
        stdout:
          'Plugin "cc-safety-net@latest" installed and added to <home>/.config/opencode/opencode.json\n',
      },
      {
        command: 'opencode',
        args: ['plugin', 'update', 'cc-safety-net@latest'],
        stderr: 'Plugin is not configured: cc-safety-net@latest\n',
        exit: 1,
      },
      {
        command: 'opencode',
        args: ['plugin', 'list'],
        stdout: 'ID             VERSION  SOURCE\ncc-safety-net  2.4.2    cc-safety-net@latest\n',
      },
      ...openCodeV2Script(),
    ],
  });
  expect(result.exitCode).toBe(0);
  expect(result.errors).toEqual([]);
  expect(result.lines).toContain('Installed OpenCode integration');
  expect(result.log).toEqual([
    'opencode --version\t<root>',
    ...OPENCODE_V2_ACTIVATION_LOG,
    'opencode plugin add cc-safety-net@latest\t<root>',
    'opencode plugin list\t<root>',
  ]);
});

test('OpenCode v2 reinstall verifies the plugin row listed after the update', async () => {
  const listingAfterUpdate = [
    {
      command: 'opencode',
      args: ['plugin', 'list'],
      stdout: 'ID  VERSION  SOURCE\n-  2.4.3  cc-safety-net@latest\n',
    },
  ];
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    seedTmp: { 'after-update/fake-script.json': JSON.stringify(listingAfterUpdate) },
    script: [
      { command: 'opencode', args: ['--version'], stdout: '2.0.19\n' },
      {
        command: 'opencode',
        args: ['plugin', 'add', 'cc-safety-net@latest'],
        stdout:
          'Plugin "cc-safety-net@latest" is already configured in <home>/.config/opencode/opencode.json\n',
      },
      {
        command: 'opencode',
        args: ['plugin', 'update', 'cc-safety-net@latest'],
        seedDir: '<root>/tmp/after-update',
        seedInto: '<root>',
      },
      {
        command: 'opencode',
        args: ['plugin', 'list'],
        stdout: 'ID  VERSION  SOURCE\ncc-safety-net  2.4.1  cc-safety-net@latest\n',
      },
    ],
  });
  expect(result.exitCode).toBe(1);
  expect(result.errors).toEqual([
    'OpenCode did not load cc-safety-net from cc-safety-net@latest. Run `opencode plugin list` for details.',
  ]);
});

test('OpenCode v2 reinstall waits for a cold service to list the plugin before updating', async () => {
  const warmService = openCodeV2Script(
    undefined,
    'Plugin "cc-safety-net@latest" is already configured in <home>/.config/opencode/opencode.json\n',
  );
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    seedTmp: { 'warm-service/fake-script.json': JSON.stringify(warmService) },
    script: [
      { command: 'opencode', args: ['plugin', 'list'], call: 1, stdout: 'No plugins found\n' },
      {
        command: 'opencode',
        args: ['plugin', 'list'],
        call: 2,
        stdout: 'ID  VERSION  SOURCE\ncc-safety-net  2.4.2  cc-safety-net@latest\n',
        seedDir: '<root>/tmp/warm-service',
        seedInto: '<root>',
      },
      {
        command: 'opencode',
        args: ['plugin', 'update', 'cc-safety-net@latest'],
        stderr: 'Plugin is not configured: cc-safety-net@latest\n',
        exit: 1,
      },
      ...warmService,
    ],
  });
  expect(result.exitCode).toBe(0);
  expect(result.errors).toEqual([]);
  expect(result.log).toContain('opencode plugin update cc-safety-net@latest\t<root>');
});

test('OpenCode v2 install waits for the plugin row to appear', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: [
      { command: 'opencode', args: ['plugin', 'list'], call: 1, stdout: 'No plugins found\n' },
      ...openCodeV2Script(),
    ],
  });
  expect(result.exitCode).toBe(0);
  expect(result.errors).toEqual([]);
  expect(result.log).toEqual([
    'opencode --version\t<root>',
    ...OPENCODE_V2_ACTIVATION_LOG,
    'opencode plugin add cc-safety-net@latest\t<root>',
    'opencode plugin list\t<root>',
    'opencode plugin list\t<root>',
  ]);
});

test('OpenCode v2 install fails with the host error when the listed plugin failed setup', async () => {
  const failedInventory = {
    location: { directory: '/x' },
    data: [
      {
        id: 'cc-safety-net',
        source: { type: 'package', target: 'cc-safety-net@latest', version: '2.4.2' },
        features: { server: true },
        state: { status: 'failed', error: 'Error: boom\n    at setup' },
      },
    ],
  };
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: [
      {
        command: 'opencode',
        args: ['api', 'plugin.list'],
        stdout: JSON.stringify(failedInventory),
      },
      ...openCodeV2Script(),
    ],
  });
  expect(result.exitCode).toBe(1);
  expect(result.errors).toEqual(['OpenCode reports cc-safety-net failed: Error: boom']);
  expect(result.log).toContain(
    'opencode api integration.list --param location[directory]=<root>\t<root>',
  );
  expect(result.log).toContain(
    'opencode api plugin.list --param location[directory]=<root>\t<root>',
  );
});

test.each([
  ['an empty inventory', JSON.stringify({ location: { directory: '/x' }, data: [] })],
  ['an unreadable inventory', 'not json'],
  [
    'an inventory with only another plugin active',
    JSON.stringify({
      location: { directory: '/x' },
      data: [
        {
          id: 'other',
          source: { type: 'package', target: 'other@latest' },
          state: { status: 'active' },
        },
      ],
    }),
  ],
])('OpenCode v2 install fails when %s shows no active cc-safety-net', async (_case, inventory) => {
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    script: [
      { command: 'opencode', args: ['api', 'plugin.list'], stdout: inventory },
      ...openCodeV2Script(),
    ],
  });
  expect(result.exitCode).toBe(1);
  expect(result.errors).toEqual([
    'OpenCode lists no active cc-safety-net for this directory. Run `opencode api plugin.list` for details.',
  ]);
});

test.each([
  '"cc-safety-net"',
  '{"package":"cc-safety-net@2.4.2","options":{"shell":"powershell"}}',
])('OpenCode v2 refuses a conflicting package spec before mutation: %s', async (entry) => {
  const config = '.config/opencode/opencode.jsonc';
  const content = `{\n// preserve options and comments\n"plugins":[${entry}]\n}`;
  const result = await flow({
    invoke: 'install',
    args: ['--opencode'],
    seed: { [config]: content },
    script: openCodeV2Script('cc-safety-net  2.4.2  cc-safety-net@latest'),
  });
  expect(result.exitCode).toBe(1);
  expect(result.log).toEqual(['opencode --version\t<root>']);
  expect(result.errors.join('\n')).toContain(config);
  expect(result.errors.join('\n')).toContain('preserving its options');
  expect(fileAt(result.tree, config)).toBe(content);
});

test.each(['1.18.28', '2.0.5', 'unknown'])(
  'rejects unsupported OpenCode %s before installing',
  async (version) => {
    const result = await flow({
      invoke: 'install',
      args: ['--opencode'],
      script: [{ command: 'opencode', args: ['--version'], stdout: version }],
    });
    expect(result.exitCode).toBe(1);
    expect(result.log).toEqual(['opencode --version\t<root>']);
    expect(result.errors.join('\n')).toContain('OpenCode 1.18.29+ or 2.0.6+');
  },
);

test('uninstalling OpenCode drops our entry and leaves the JSONC comments alone', async () => {
  const config = '.config/opencode/opencode.jsonc';
  const result = await flow({
    invoke: 'uninstall',
    args: ['--opencode'],
    seed: {
      [config]: '{\n  // plugins\n  "plugin": ["cc-safety-net@latest", "other-plugin"]\n}\n',
    },
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: [`Uninstalled OpenCode plugin from <home>/${config}`, ''],
    log: [],
  });
  expect(fileAt(result.tree, config)).toBe('{\n  // plugins\n  "plugin": [ "other-plugin"]\n}\n');
});

const OPENCLAW_NOTE = [
  'Restart the OpenClaw Gateway to apply the change.',
  'If plugins.allow is set in openclaw.json, it must also list cc-safety-net.',
];
const openclawScript = (status: string) => [
  {
    command: 'openclaw',
    args: ['plugins', 'inspect'],
    stdout: `${JSON.stringify({ plugin: { status } })}\n`,
    stderr: 'plugin lifecycle trace\n',
  },
  { command: 'openclaw' },
];
const LOADED = `${JSON.stringify({ plugin: { status: 'loaded' } })}\n`;
const DISABLED = `${JSON.stringify({ plugin: { status: 'disabled' } })}\n`;
const openclawCalls = [
  'openclaw plugins install <repo>/dist/openclaw/cc-safety-net --force --accept-capabilities\t<root>',
  'openclaw plugins inspect cc-safety-net --runtime --json\t<root>',
].sort();

const installedOpenClaw = {
  '.openclaw/extensions/cc-safety-net/index.js': `${buildOpenClawArtifactHeader('dev')}export default {};\n`,
  '.openclaw/extensions/cc-safety-net/openclaw.plugin.json': '{"id":"cc-safety-net"}\n',
  '.openclaw/extensions/cc-safety-net/package.json': '{"name":"cc-safety-net"}\n',
};

test.each([
  [
    'OpenCode v2',
    (existing: boolean) => ({
      args: ['--opencode'],
      script: existing
        ? openCodeV2Script(
            undefined,
            'Plugin "cc-safety-net@latest" is already configured in <home>/.config/opencode/opencode.json\n',
          )
        : openCodeV2Script(),
    }),
  ],
  [
    'OpenCode v1',
    (existing: boolean) => ({
      args: ['--opencode'],
      script: opencodeScript(opencodePackage('export const CCSafetyNetPlugin = () => ({});\n')),
      seed: existing
        ? { '.config/opencode/opencode.jsonc': '{"plugin":["cc-safety-net@latest"]}' }
        : undefined,
    }),
  ],
  [
    'Pi',
    (existing: boolean) => ({
      args: ['--pi'],
      script: [{ command: 'pi' }],
      seed: existing
        ? { '.pi/agent/settings.json': '{"packages":["npm:cc-safety-net"]}' }
        : undefined,
    }),
  ],
  [
    'Oh My Pi',
    (existing: boolean) => ({
      args: ['--omp'],
      script: [{ command: 'omp' }],
      seed: existing
        ? { '.omp/plugins/omp-plugins.lock.json': '{"plugins":{"cc-safety-net":{"enabled":true}}}' }
        : undefined,
    }),
  ],
  [
    'OpenClaw',
    (existing: boolean) => ({
      args: ['--openclaw'],
      script: openclawScript('loaded'),
      seed: existing ? installedOpenClaw : undefined,
    }),
  ],
  [
    'DeepSeek Harness',
    (existing: boolean) => ({
      args: ['--deepseek-harness'],
      env: { DSH_HOME: '<home>/.dsh' },
      seed: {
        '.dsh/profiles/work/package.json': dshManifest(['cc-safety-net']),
        [DSH_WEB_PROFILE]: existing ? dshManifest(['cc-safety-net']) : '{}',
      },
      seedTmp: { 'web-profile/package.json': dshManifest(['cc-safety-net']) },
      script: dshWebAdd('<root>/tmp/web-profile'),
    }),
  ],
] as const)('%s shows the verification link only for a fresh install', async (_, spec) => {
  const fresh = await flow({ invoke: 'install', interactive: true, ...spec(false) });
  const repeat = await flow({ invoke: 'install', interactive: true, ...spec(true) });
  expect(fresh.exitCode).toBe(0);
  expect(repeat.exitCode).toBe(0);
  expect(fresh.lines.filter((line) => line.includes(verificationUrl))).toHaveLength(1);
  expect(repeat.lines.filter((line) => line.includes(verificationUrl))).toHaveLength(0);
});

test('OpenClaw installs the packaged plugin and verifies that it loaded', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--openclaw'],
    script: openclawScript('loaded'),
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: ['Installed OpenClaw integration', ...OPENCLAW_NOTE, ''],
    log: openclawCalls,
  });
});

test('an OpenClaw plugin that did not load fails the install', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--openclaw'],
    script: openclawScript('error'),
  });

  expect(result).toMatchObject({
    exitCode: 1,
    lines: [''],
    errors: [
      'OpenClaw reports the cc-safety-net plugin with status "error". Run `openclaw plugins inspect cc-safety-net --runtime` for details.',
    ],
    log: openclawCalls,
  });
});

test('OpenClaw reinstall after uninstall re-enables the plugin that uninstall left disabled', async () => {
  const result = await flow({
    invoke: ['install', 'uninstall', 'install'],
    args: ['--openclaw'],
    script: [
      { command: 'openclaw', args: ['plugins', 'inspect'], call: 1, stdout: LOADED },
      { command: 'openclaw', args: ['plugins', 'inspect'], call: 2, stdout: DISABLED },
      { command: 'openclaw', args: ['plugins', 'inspect'], call: 3, stdout: LOADED },
      { command: 'openclaw' },
    ],
  });

  expect(result).toMatchObject({
    exitCode: [0, 0, 0],
    lines: [
      'Installed OpenClaw integration',
      ...OPENCLAW_NOTE,
      'Uninstalled OpenClaw integration',
      'Installed OpenClaw integration',
      ...OPENCLAW_NOTE,
      '',
    ],
    log: [
      ...openclawCalls,
      ...openclawCalls,
      'openclaw plugins uninstall cc-safety-net --force\t<root>',
      'openclaw plugins enable cc-safety-net\t<root>',
      'openclaw plugins inspect cc-safety-net --runtime --json\t<root>',
    ].sort(),
  });
});

test('an installed OpenClaw plugin the user disabled stays disabled', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--openclaw'],
    script: openclawScript('disabled'),
    seed: installedOpenClaw,
  });

  expect(result).toMatchObject({
    exitCode: 1,
    errors: [
      'OpenClaw reports the cc-safety-net plugin with status "disabled"; run `openclaw plugins enable cc-safety-net`. Run `openclaw plugins inspect cc-safety-net --runtime` for details.',
    ],
    log: openclawCalls,
  });
});

test('an OpenClaw extension directory that is not ours is never touched', async () => {
  const result = await flow({
    invoke: 'uninstall',
    args: ['--openclaw'],
    script: [{ command: 'openclaw' }],
    seed: { '.openclaw/extensions/cc-safety-net/index.js': 'module.exports = {};\n' },
  });

  expect(result).toMatchObject({
    exitCode: 1,
    errors: [
      'Refusing to modify <home>/.openclaw/extensions/cc-safety-net: it does not hold a cc-safety-net managed OpenClaw plugin. Move or remove it, then run the command again.',
    ],
    log: [],
  });
  expect(fileAt(result.tree, '.openclaw/extensions/cc-safety-net/index.js')).toBe(
    'module.exports = {};\n',
  );
});

const AMP_REPOSITORIES = `${JSON.stringify([
  { scope: 'user', exists: true, viewerCanWrite: true, cloneRef: 'amp://user-plugins' },
])}\n`;
const AMP_POLICY_STAMP =
  ';globalThis.__CC_SAFETY_NET_EMBEDDED_POLICY__ = {"version":1,"safety":{"level":"strict","overrides":{}},"workflow":{"worktree_mode":false},"destructive_command_protection":{"enabled":true,"overrides":{},"allow_paths":[]},"secret_protection":{"enabled":true,"overrides":{},"deny_paths":[],"allow_paths":[]},"audit":{"retention_days":30}};\n';
const AMP_NOTE =
  'Amp personal plugins apply to every Amp session, including Orb threads. Restart Amp or run "plugins: reload" to apply the change.';
const ampScript = (checkout: string, porcelain: string) => [
  { command: 'amp', args: ['plugins', 'repositories'], stdout: AMP_REPOSITORIES },
  { command: 'amp', args: ['clone', 'user-plugins'], seedDir: checkout },
  { command: 'git', args: ['add'], snapshotTo: '<root>/tmp/staged' },
  { command: 'git', args: ['rm'], snapshotTo: '<root>/tmp/staged' },
  { command: 'git', args: ['status', '--porcelain'], stdout: porcelain },
  { command: 'git' },
];

test('Amp commits the plugin with the embedded policy into the personal repository', async () => {
  const result = await flow({
    invoke: 'install',
    args: ['--amp'],
    seed: { '.cc-safety-net/policy.json': '{"safety":{"level":"strict"}}\n' },
    script: ampScript(
      fixtureDir({ 'README.md': 'personal plugins\n' }),
      ' M cc-safety-net/index.ts\n',
    ),
  });

  expect({ ...result, tmp: undefined }).toMatchObject({
    exitCode: 0,
    lines: ['Installed Amp Code plugin at amp://user-plugins/cc-safety-net', AMP_NOTE, ''],
    log: [
      'amp plugins repositories --json\t<root>',
      'amp clone user-plugins <root>/tmp/cc-safety-net-amp-<id>\t<root>',
      'git add -- cc-safety-net/index.ts\t<root>/tmp/cc-safety-net-amp-<id>',
      'git status --porcelain\t<root>/tmp/cc-safety-net-amp-<id>',
      'git -c commit.gpgsign=false -c user.name=cc-safety-net -c user.email=cc-safety-net@localhost commit -m chore: update cc-safety-net plugin to vdev\t<root>/tmp/cc-safety-net-amp-<id>',
      'git push origin HEAD\t<root>/tmp/cc-safety-net-amp-<id>',
    ].sort(),
  });
  expect(result.tmp.map((entry) => entry.path)).toEqual([
    'staged',
    'staged/README.md',
    'staged/cc-safety-net',
    'staged/cc-safety-net/index.ts',
  ]);
  const staged = result.tmp.find((entry) => entry.path === 'staged/cc-safety-net/index.ts');
  expect(staged?.content?.slice(0, AMP_MANAGED_HEADER.length)).toBe(AMP_MANAGED_HEADER);
  expect(staged?.content?.slice(-AMP_POLICY_STAMP.length)).toBe(AMP_POLICY_STAMP);
});

test('uninstalling Amp removes only our entry from the checkout', async () => {
  const result = await flow({
    invoke: 'uninstall',
    args: ['--amp'],
    script: ampScript(
      fixtureDir({
        'README.md': 'personal plugins\n',
        'cc-safety-net/index.ts': `${AMP_MANAGED_HEADER}\n// version: dev\n`,
      }),
      ' D cc-safety-net/index.ts\n',
    ),
  });

  expect(result).toMatchObject({
    exitCode: 0,
    lines: ['Uninstalled Amp Code plugin from amp://user-plugins/cc-safety-net', AMP_NOTE, ''],
  });
  expect(result.log).toContain(
    'git rm -- cc-safety-net/index.ts\t<root>/tmp/cc-safety-net-amp-<id>',
  );
});

test('the selector can cancel, install several targets in order, or hand over to update', async () => {
  const selection = (targets: readonly InstallTarget[] | null | 'update') => () => ({
    probeTargets: () => true,
    detectConfiguredTargets: async () => [],
    selectTargets: async (_action: string, choices: readonly InstallTargetChoice[]) => {
      expect(choices).toContainEqual({
        target: 'cursor',
        label: 'Cursor',
        flag: '--cursor',
        available: true,
      });
      return targets;
    },
    selectKimiInstallMethod: async () => 'global-hook' as const,
    runUpdate: async () => 7,
  });

  const cancelled = await flow({ invoke: 'install', options: selection(null) });
  expect(cancelled).toMatchObject({
    exitCode: 0,
    lines: ['Cancelled: nothing was installed.', ''],
    log: [],
  });

  const selected = await flow({
    invoke: 'install',
    options: selection(['kimi-code', 'cursor']),
  });
  expect(selected).toMatchObject({
    exitCode: 0,
    lines: [
      'Installed Cursor hook in <home>/.cursor/hooks.json',
      'Installed Kimi Code hook in <home>/.kimi-code/config.toml',
      '',
    ],
  });

  const handedOver = await flow({ invoke: 'install', options: selection('update') });
  expect(handedOver).toMatchObject({ exitCode: 7, lines: [''], log: [] });
});

test('the picker offers a CLI on PATH that is slow to answer and greys out one that is absent', async () => {
  const offered: InstallTargetChoice[] = [];
  await flow({
    invoke: 'install',
    script: [{ command: 'opencode', args: ['--version'], delayMs: 6000 }],
    options: () => ({
      detectConfiguredTargets: async () => [],
      selectTargets: async (_action: string, choices: readonly InstallTargetChoice[]) => {
        offered.push(...choices);
        return null;
      },
    }),
  });

  expect(offered.find((choice) => choice.target === 'opencode')).toMatchObject({
    available: true,
  });
  expect(offered.find((choice) => choice.target === 'droid')).toMatchObject({
    available: false,
    unavailableReason: 'CLI not installed',
  });
}, 15_000);

test('the uninstall selector does not offer a Cursor covered only by the Claude Code plugin', async () => {
  const offered: InstallTargetChoice[] = [];
  const result = await flow({
    invoke: 'uninstall',
    seed: CLAUDE_CURSOR_PLUGIN_SEED,
    options: () => ({
      probeTargets: () => true,
      fetchVersion: async () => null,
      selectTargets: async (_action: string, choices: readonly InstallTargetChoice[]) => {
        offered.push(...choices);
        return null;
      },
    }),
  });

  expect(result.exitCode).toBe(0);
  expect(offered.find((choice) => choice.target === 'cursor')).toMatchObject({
    available: false,
    unavailableReason: 'not installed',
  });
  expect(offered.find((choice) => choice.target === 'claude-code')).toMatchObject({
    available: true,
  });
});

test('VS Code installs from inside the editor, so install and uninstall print the steps', async () => {
  const installed = await flow({ invoke: 'install', args: ['--vscode'] });
  const uninstalled = await flow({ invoke: 'uninstall', args: ['--vscode'] });

  expect(installed).toMatchObject({ exitCode: 0, errors: [], log: [] });
  expect(installed.lines.join('\n')).toContain(
    'vscode://chat-plugin/add-marketplace?ref=kenryu42%2Fcc-marketplace',
  );
  expect(uninstalled).toMatchObject({ exitCode: 0, errors: [], log: [] });
  expect(uninstalled.lines.join('\n')).toContain('Switch cc-safety-net off');
});
