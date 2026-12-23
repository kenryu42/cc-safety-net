import { afterEach, describe, expect, test } from 'bun:test';
import { realpathSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import {
  fetchHealth as portedHealth,
  fetchIntegrations as portedIntegrations,
  runIntegration as portedRunIntegration,
} from '@/gui/index';
import { getIntegrationDisplayName, installIntegrationMetadata } from '@/hosts/catalog';
import { mockVersionFetcher } from '../helpers';
import type { TreeSpec } from '../helpers/fixture-tree';
import { differential } from '../helpers/host-differential';
import {
  createTempRoot,
  isolationEnv,
  normalize,
  removeTempRoots,
  snapshotHome,
  WINDOWS_SEPARATOR_FOLDS,
  withProcessEnv,
} from '../helpers/temp-home';

const PLUGIN_ID = 'cc-safety-net@cc-marketplace';
const CLAUDE_PLUGINS = '.claude/plugins/installed_plugins.json';

const installedPlugin = (enabled: boolean): TreeSpec => ({
  [CLAUDE_PLUGINS]: `${JSON.stringify({ plugins: { [PLUGIN_ID]: [{ scope: 'user' }] } })}\n`,
  '.claude/settings.json': `${JSON.stringify({ enabledPlugins: { [PLUGIN_ID]: enabled } })}\n`,
});

type Integrations = Awaited<ReturnType<typeof portedIntegrations>>;

const UPDATE = { currentVersion: 'dev', latestVersion: '9.9.9', updateAvailable: true };

const integrationsOver = async (seed: TreeSpec) => {
  const outcome = (
    await differential({ seed }, (environment) =>
      portedIntegrations(environment, { fetcher: mockVersionFetcher }),
    )
  ).outcome;
  if (outcome.kind !== 'returned') throw new Error(`fetchIntegrations threw: ${outcome.message}`);
  return outcome.value as Integrations;
};

const statusOf = (status: Integrations, target: string) =>
  status.targets.find((entry) => entry.target === target)?.status;

describe('the GUI integrations probe', () => {
  afterEach(removeTempRoots);

  test('lists every catalog target in order with its display name and this build', async () => {
    const status = await integrationsOver({});

    expect(status.targets.map((entry) => entry.target)).toStrictEqual(
      installIntegrationMetadata.map((meta) => meta.id),
    );
    expect(status.targets.map((entry) => entry.label)).toStrictEqual(
      installIntegrationMetadata.map((meta) => getIntegrationDisplayName(meta.id)),
    );
    expect(status.targets.find((entry) => entry.target === 'claude-code')?.version).toBe('1.0.0');
    expect(status.system.version).toBe('dev');
    expect(status.system.platform).toBe(`${process.platform} ${process.arch}`);
  });

  test.each([
    ['active', true],
    ['disabled', false],
  ] as const)('reads the Claude Code plugin state off disk as %s', async (expected, enabled) => {
    expect(statusOf(await integrationsOver(installedPlugin(enabled)), 'claude-code')).toBe(
      expected,
    );
  });

  test.each([
    ['with', 'cc-safety-net@latest', ['integration.list', 'plugin.list']],
    ['without', 'other@latest', []],
  ])(
    'asks OpenCode v2 for its plugin inventory only %s a cc-safety-net entry',
    async (_case, plugin, operations) => {
      const asked: string[] = [];
      await differential(
        { seed: { '.config/opencode/opencode.json': JSON.stringify({ plugins: [plugin] }) } },
        (environment) =>
          portedIntegrations(environment, {
            fetcher: async (args) => {
              if (args[0] === 'opencode' && args[1] === 'api') asked.push(String(args[2]));
              return args.join(' ') === 'opencode --version' ? '2.0.19' : null;
            },
          }),
      );
      expect(asked).toEqual(operations);
    },
  );

  test('reports a plugin record it cannot parse as uninspected, not as absent', async () => {
    const unreadable = await integrationsOver({ [CLAUDE_PLUGINS]: 'nope' });

    expect(statusOf(unreadable, 'claude-code')).toBe('not-inspected');
    expect(statusOf(await integrationsOver({}), 'claude-code')).toBe('not-installed');
  });
});

describe('the GUI health probe', () => {
  test('passes the update check through without the running version', async () => {
    expect(await portedHealth({ checkUpdates: async () => UPDATE })).toStrictEqual({
      update: { latestVersion: '9.9.9', updateAvailable: true },
    });
  });
});

describe('the GUI installer wrapper', () => {
  afterEach(removeTempRoots);

  const CURSOR_HOOKS = '.cursor/hooks.json';
  const OVERRIDES = {
    probeTargets: () => false,
    fetchVersion: async () => null,
    detectConfiguredTargets: async () => [],
  };

  type Runner = typeof portedRunIntegration;

  const hooksFile = (tree: readonly { path: string; content?: string }[]) =>
    tree.find((entry) => entry.path === CURSOR_HOOKS)?.content ?? '';

  const homeFor = (label: string) => {
    const home = join(createTempRoot(`gui-install-${label}-`), 'home');
    isolationEnv(home);
    return home;
  };

  const folded = <T>(value: T, home: string) =>
    normalize(value, [
      [realpathSync(home), '<home>'],
      [home, '<home>'],
      ...WINDOWS_SEPARATOR_FOLDS,
    ]);

  const lifecycle = (run: Runner, home: string) =>
    withProcessEnv(isolationEnv(home), async () => {
      const install = await run('install', 'cursor', OVERRIDES);
      const installed = snapshotHome(home);
      const uninstall = await run('uninstall', 'cursor', OVERRIDES);
      return folded({ install, installed, uninstall, removed: snapshotHome(home) }, home);
    });

  const bothSides = (run: (runner: Runner, home: string) => Promise<unknown>) =>
    run(portedRunIntegration, homeFor('ported'));

  test('installs and removes the target the GUI asked for, reporting what it wrote', async () => {
    const result = (await bothSides(lifecycle)) as Awaited<ReturnType<typeof lifecycle>>;

    expect(result.install).toStrictEqual({
      ok: true,
      output: `Installed Cursor hook in <home>/${CURSOR_HOOKS}`,
    });
    expect(hooksFile(result.installed)).toContain('cc-safety-net hook --cursor');
    expect(result.uninstall).toStrictEqual({
      ok: true,
      output: `Uninstalled Cursor hook from <home>/${CURSOR_HOOKS}`,
    });
    expect(hooksFile(result.removed)).not.toContain('cc-safety-net');
  });

  test('reports a failed install with the error the installer printed', async () => {
    const result = (await bothSides((run, home) =>
      withProcessEnv(isolationEnv(home), async () => {
        writeFileSync(join(home, '.cursor'), 'not a directory\n');
        return folded(await run('install', 'cursor', OVERRIDES), home);
      }),
    )) as { ok: boolean; output: string };

    expect(result.ok).toBeFalse();
    expect(result.output).toContain(posix.join('<home>', '.cursor'));
  });

  test('VS Code is a handoff to the editor, so the GUI never reports it as done', async () => {
    const result = (await bothSides((run, home) =>
      withProcessEnv(isolationEnv(home), () => run('install', 'vscode', OVERRIDES)),
    )) as { ok: boolean; output: string };

    expect(result.ok).toBeFalse();
    expect(result.output).toContain('vscode://chat-plugin/add-marketplace');
  });

  test('serializes overlapping runs so neither captures the other output', async () => {
    const result = (await bothSides((run, home) =>
      withProcessEnv(isolationEnv(home), async () => {
        const first = run('install', 'cursor', OVERRIDES);
        const second = run('uninstall', 'cursor', OVERRIDES);
        return folded({ first: await first, second: await second, tree: snapshotHome(home) }, home);
      }),
    )) as {
      first: { ok: boolean; output: string };
      second: { ok: boolean; output: string };
      tree: { path: string }[];
    };

    expect(result.first.output).toBe(
      `Installed Cursor hook in ${posix.join('<home>', CURSOR_HOOKS)}`,
    );
    expect(result.second.output).toBe(
      `Uninstalled Cursor hook from ${posix.join('<home>', CURSOR_HOOKS)}`,
    );
    expect(hooksFile(result.tree)).not.toContain('cc-safety-net');
  });

  test('leaves the console it borrowed exactly as it found it', async () => {
    const before = { log: console.log, error: console.error };

    await bothSides((run, home) =>
      withProcessEnv(isolationEnv(home), async () =>
        folded(await run('install', 'cursor', OVERRIDES), home),
      ),
    );

    expect(console.log).toBe(before.log);
    expect(console.error).toBe(before.error);
  });
});
