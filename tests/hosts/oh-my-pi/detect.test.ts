import { afterEach, expect, test } from 'bun:test';
import type { HookDetection } from '@/hosts/detect/context';
import { detect as detectOhMyPi } from '@/hosts/oh-my-pi/detect';
import type { TreeSpec } from '../../helpers/fixture-tree';
import { detectionRunner } from '../../helpers/host-differential';
import { removeTempRoots } from '../../helpers/temp-home';

const LOCK = '.omp/plugins/omp-plugins.lock.json';
const lock = (plugins: Record<string, unknown>): TreeSpec => ({
  [LOCK]: JSON.stringify({ plugins, settings: {} }),
});

const detection = detectionRunner((environment) =>
  detectOhMyPi({ environment, cwd: environment.home }),
);

const status = (value: HookDetection) => ({ kind: 'returned' as const, value });

afterEach(removeTempRoots);

test.each([
  ['Oh My Pi never wrote its plugin lock', {} as TreeSpec],
  ['the lock holds no plugin map', { [LOCK]: '{}' } as TreeSpec],
  ['another plugin is installed', lock({ other: { version: '1.0.0', enabled: true } })],
])('reports Oh My Pi absent when %s', async (_case, seed) => {
  expect(await detection(seed)).toEqual(status({ platform: 'oh-my-pi', status: 'n/a' }));
});

test('reports the plugin configured for the entry omp plugin install writes', async () => {
  expect(
    await detection(
      lock({ 'cc-safety-net': { version: '2.13.0', enabledFeatures: null, enabled: true } }),
    ),
  ).toEqual(
    status({
      platform: 'oh-my-pi',
      status: 'configured',
      method: 'plugin',
      configPath: `<home>/${LOCK}`,
    }),
  );
});

test('reports the plugin disabled for the entry omp plugin disable writes', async () => {
  expect(
    await detection(
      lock({ 'cc-safety-net': { version: '2.13.0', enabledFeatures: null, enabled: false } }),
    ),
  ).toEqual(
    status({
      platform: 'oh-my-pi',
      status: 'disabled',
      method: 'plugin',
      configPath: `<home>/${LOCK}`,
      errors: ['cc-safety-net is installed but disabled in Oh My Pi plugins'],
    }),
  );
});

test.each([
  ['a directory sits where the lock belongs', null],
  ['the lock is not JSON', '{ plugins: '],
])('refuses to guess when %s', async (_case, entry) => {
  expect(await detection({ [LOCK]: entry })).toEqual(
    status({ platform: 'oh-my-pi', status: 'not-inspected' }),
  );
});
