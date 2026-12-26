import { afterEach, describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import { buildHermesAgentPluginFiles } from '@/hosts/hermes-agent/artifact';
import { detect as detectHermes } from '@/hosts/hermes-agent/detect';
import {
  getHermesAgentPluginDir,
  getHermesHomeDir,
  installHermesAgent,
  uninstallHermesAgent,
} from '@/hosts/hermes-agent/install';
import { describeOutcome, type TreeEntry, type TreeSpec } from '../../helpers/fixture-tree';
import { differential, hostRunner } from '../../helpers/host-differential';
import {
  createTempRoot,
  DEFAULT_HERMES_HOME,
  environmentFor,
  isolationEnv,
  removeTempRoots,
} from '../../helpers/temp-home';

const DIR = `${DEFAULT_HERMES_HOME}/plugins/cc-safety-net`;
const DIR_PATH = `<home>/${DIR}`;
const NOT_ENABLED =
  'cc-safety-net is not enabled in Hermes; run `hermes plugins enable cc-safety-net`';
const NOT_A_DIRECTORY: readonly [string, string] = [
  `Refusing to install ${DIR_PATH}: not a regular directory. Move or remove it and rerun install --hermes-agent.`,
  `Refusing to remove ${DIR_PATH}: not a regular directory. Move or remove it and rerun uninstall --hermes-agent.`,
];
const NOT_A_DIRECTORY_ERRORS = [
  `${DIR_PATH} is a symlink or not a directory; move or remove it before installing`,
];

const managedFiles = (dir: string, version: string): Record<string, string> =>
  Object.fromEntries(
    buildHermesAgentPluginFiles(version).map((file) => [`${dir}/${file.name}`, file.content]),
  );

const installedTree = (dir: string) => ({ [dir]: 'directory', ...managedFiles(dir, 'dev') });

const entriesUnder = (tree: TreeEntry[] | undefined, prefix: string) =>
  Object.fromEntries(
    (tree ?? [])
      .filter((entry) => entry.path === prefix || entry.path.startsWith(`${prefix}/`))
      .map((entry) => [entry.path, entry.content ?? entry.target ?? entry.kind]),
  );

const { row } = hostRunner((environment) => ({
  install: () => installHermesAgent(environment),
  detect: () => detectHermes({ environment, cwd: environment.home }),
  uninstall: () => uninstallHermesAgent(environment),
}));

function expectHermesRow(
  steps: Awaited<ReturnType<typeof row>>['steps'],
  expected: { dir: string; alreadyInstalled: boolean },
) {
  const path = `<home>/${expected.dir}`;
  expect({
    install: steps?.install.result,
    installed: entriesUnder(steps?.install.tree, expected.dir),
    detected: steps?.install.detection,
    reinstall: steps?.reinstall.result,
    reinstallTree: steps?.reinstall.tree,
    left: entriesUnder(steps?.uninstall.tree, expected.dir),
    detectedAfter: steps?.uninstall.detection,
    finalUninstall: steps?.finalUninstall,
  }).toEqual({
    install: { ok: true, value: { path, alreadyInstalled: expected.alreadyInstalled } },
    installed: installedTree(expected.dir),
    detected: {
      platform: 'hermes-agent',
      status: 'disabled',
      method: 'plugin directory',
      configPath: path,
      errors: [NOT_ENABLED],
    },
    reinstall: { ok: true, value: { path, alreadyInstalled: true } },
    reinstallTree: steps?.install.tree,
    left: {},
    detectedAfter: { platform: 'hermes-agent', status: 'n/a', configPath: path },
    finalUninstall: { ok: true, value: { path, alreadyInstalled: false } },
  });
}

afterEach(removeTempRoots);

describe('the Hermes Agent plugin directory differential', () => {
  test('writes the shim and its manifest into a home that has neither', async () => {
    expectHermesRow((await row({})).steps, { dir: DIR, alreadyInstalled: false });
  });

  test('replaces files stamped with an older version', async () => {
    expectHermesRow((await row(managedFiles(DIR, '1.0.0'))).steps, {
      dir: DIR,
      alreadyInstalled: false,
    });
  });

  test.each([
    [
      'a padded HERMES_HOME, trimmed the way Hermes trims it',
      ' <home>/hermes-home ',
      'hermes-home',
    ],
    ['an empty HERMES_HOME, which falls back to the default home', '', DEFAULT_HERMES_HOME],
  ])('follows %s', async (_case, hermesHome, hermesDir) => {
    const dir = `${hermesDir}/plugins/cc-safety-net`;
    const { steps } = await row({}, { HERMES_HOME: hermesHome });

    expectHermesRow(steps, { dir, alreadyInstalled: false });
  });

  test.each([
    [
      'a sticky profile under the default home',
      {},
      { [`${DEFAULT_HERMES_HOME}/active_profile`]: 'work\n' },
      `${DEFAULT_HERMES_HOME}/profiles/work`,
    ],
    [
      'a sticky profile named in mixed case, lowercased',
      {},
      { [`${DEFAULT_HERMES_HOME}/active_profile`]: 'Work\n' },
      `${DEFAULT_HERMES_HOME}/profiles/work`,
    ],
    [
      'a sticky default profile, which is the home itself',
      {},
      { [`${DEFAULT_HERMES_HOME}/active_profile`]: 'default\n' },
      DEFAULT_HERMES_HOME,
    ],
    [
      'a sticky DEFAULT profile, matched case-insensitively',
      {},
      { [`${DEFAULT_HERMES_HOME}/active_profile`]: ' DEFAULT \n' },
      DEFAULT_HERMES_HOME,
    ],
    [
      'an empty sticky profile file',
      {},
      { [`${DEFAULT_HERMES_HOME}/active_profile`]: '  \n' },
      DEFAULT_HERMES_HOME,
    ],
    [
      'a sticky profile under a HERMES_HOME root',
      { HERMES_HOME: '<home>/hermes-root' },
      { 'hermes-root/active_profile': 'work\n' },
      'hermes-root/profiles/work',
    ],
    [
      'a HERMES_HOME that already names a profile, ignoring the sticky one',
      { HERMES_HOME: '<home>/hermes-root/profiles/p' },
      { 'hermes-root/active_profile': 'work\n' },
      'hermes-root/profiles/p',
    ],
  ])('follows %s', async (_case, env, seed, hermesDir) => {
    const dir = `${hermesDir}/plugins/cc-safety-net`;
    const { steps } = await row(seed, env);

    expectHermesRow(steps, { dir, alreadyInstalled: false });
  });

  test('refuses a sticky profile name that would leave the profiles directory', async () => {
    const seed = { [`${DEFAULT_HERMES_HOME}/active_profile`]: '../escape\n' };
    const message = `Invalid Hermes profile name "../escape" in <home>/${DEFAULT_HERMES_HOME}/active_profile; run \`hermes profile use <name>\` with a valid profile.`;
    const { steps, tree } = await row(seed);

    expect({
      install: steps?.install.result,
      detected: steps?.install.detection,
      uninstall: steps?.uninstall.result,
      hermes: entriesUnder(tree, DEFAULT_HERMES_HOME),
    }).toEqual({
      install: { ok: false, error: { name: 'Error', message } },
      detected: { platform: 'hermes-agent', status: 'n/a', errors: [message] },
      uninstall: { ok: false, error: { name: 'Error', message } },
      hermes: { [DEFAULT_HERMES_HOME]: 'directory', ...seed },
    });
  });
});

describe('refusing a managed path that is not ours', () => {
  const REFUSALS: readonly (readonly [
    string,
    TreeSpec,
    Record<string, string>,
    string,
    string,
    string[],
  ])[] = [
    [
      'a symlink standing in for the plugin directory',
      { 'elsewhere/keep.txt': 'kept', [DIR]: { symlink: '../../elsewhere' } } as TreeSpec,
      { [DIR]: '../../elsewhere' },
      ...NOT_A_DIRECTORY,
      NOT_A_DIRECTORY_ERRORS,
    ],
    [
      'a plain file standing in for the plugin directory',
      { [DIR]: 'not a directory' } as TreeSpec,
      { [DIR]: 'not a directory' },
      ...NOT_A_DIRECTORY,
      NOT_A_DIRECTORY_ERRORS,
    ],
    [
      'a shim someone else wrote',
      { ...managedFiles(DIR, 'dev'), [`${DIR}/__init__.py`]: 'print("mine")\n' } as TreeSpec,
      {
        [DIR]: 'directory',
        ...managedFiles(DIR, 'dev'),
        [`${DIR}/__init__.py`]: 'print("mine")\n',
      },
      `Refusing to overwrite unmanaged file at ${DIR_PATH}/__init__.py. Move or remove it.`,
      `Refusing to remove unmanaged file at ${DIR_PATH}/__init__.py. Move or remove it.`,
      [`Unmanaged __init__.py occupies ${DIR_PATH}/__init__.py; move or remove it`],
    ],
    [
      'a manifest someone else wrote',
      { ...managedFiles(DIR, 'dev'), [`${DIR}/plugin.yaml`]: 'name: theirs\n' },
      { [DIR]: 'directory', ...managedFiles(DIR, 'dev'), [`${DIR}/plugin.yaml`]: 'name: theirs\n' },
      `Refusing to overwrite unmanaged file at ${DIR_PATH}/plugin.yaml. Move or remove it.`,
      `Refusing to remove unmanaged file at ${DIR_PATH}/plugin.yaml. Move or remove it.`,
      [`Unmanaged plugin.yaml occupies ${DIR_PATH}/plugin.yaml; move or remove it`],
    ],
    [
      'a manifest that is a symlink',
      {
        ...managedFiles(DIR, 'dev'),
        [`${DIR}/plugin.yaml`]: { symlink: 'elsewhere.yaml' },
      } as TreeSpec,
      {
        [DIR]: 'directory',
        ...managedFiles(DIR, 'dev'),
        [`${DIR}/plugin.yaml`]: 'elsewhere.yaml',
      },
      `Refusing to overwrite ${DIR_PATH}/plugin.yaml: not a regular file. Move or remove it.`,
      `Refusing to remove ${DIR_PATH}/plugin.yaml: not a regular file. Move or remove it.`,
      [`${DIR_PATH}/plugin.yaml is a symlink or not a regular file; move or remove it`],
    ],
  ];

  test.each(REFUSALS)(
    'leaves %s exactly as it found it',
    async (_case, seed, left, installMessage, uninstallMessage, errors) => {
      const { steps } = await row(seed);

      expect({
        install: steps?.install.result,
        uninstall: steps?.uninstall.result,
        detected: steps?.install.detection,
        left: entriesUnder(steps?.uninstall.tree, DIR),
      }).toEqual({
        install: { ok: false, error: { name: 'Error', message: installMessage } },
        uninstall: { ok: false, error: { name: 'Error', message: uninstallMessage } },
        detected: { platform: 'hermes-agent', status: 'n/a', configPath: DIR_PATH, errors },
        left,
      });
    },
  );
});

describe('removing the Hermes Agent plugin', () => {
  const uninstallOnly = async (seed: TreeSpec) =>
    await differential(
      {
        seed,
      },
      (environment) => describeOutcome(() => uninstallHermesAgent(environment)),
    );

  test('takes its own bytecode cache with it but keeps a directory the user still uses', async () => {
    const removal = await uninstallOnly({
      ...managedFiles(DIR, 'dev'),
      [`${DIR}/__pycache__/x.pyc`]: 'cached',
      [`${DIR}/notes.txt`]: 'mine',
    });

    expect(removal.outcome).toEqual({
      kind: 'returned',
      value: { ok: true, value: { path: DIR_PATH, alreadyInstalled: true } },
    });
    expect(entriesUnder(removal.tree, DIR)).toEqual({
      [DIR]: 'directory',
      [`${DIR}/notes.txt`]: 'mine',
    });
  });
});

describe('the default Hermes home', () => {
  test('is the hermes folder in LOCALAPPDATA on Windows', () => {
    expect(getHermesHomeDir(environmentFor('/u', { LOCALAPPDATA: '/u/local' }), 'win32')).toBe(
      join('/u/local', 'hermes'),
    );
    expect(getHermesHomeDir(environmentFor('/u', { LOCALAPPDATA: ' ' }), 'win32')).toBe(
      join('/u', 'AppData', 'Local', 'hermes'),
    );
  });

  test('is .hermes in the user home elsewhere, whatever LOCALAPPDATA says', () => {
    expect(getHermesHomeDir(environmentFor('/u', { LOCALAPPDATA: '/u/local' }), 'linux')).toBe(
      join('/u', '.hermes'),
    );
  });

  test.skipIf(process.platform !== 'win32')(
    'puts the plugin under LOCALAPPDATA on a Windows host',
    () => {
      const home = join(createTempRoot('cc-safety-net-hermes-windows-'), 'home');
      const localAppData = join(home, 'AppData', 'Local');

      expect(
        getHermesAgentPluginDir(
          environmentFor(home, isolationEnv(home, { LOCALAPPDATA: localAppData })),
        ),
      ).toBe(join(localAppData, 'hermes', 'plugins', 'cc-safety-net'));
    },
  );
});
