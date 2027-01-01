import { afterEach, expect, test } from 'bun:test';
import { cpSync } from 'node:fs';
import { join } from 'node:path';
import type { DoctorReport } from '@/hosts/doctor-types';
import pkg from '../../../package.json';
import { REPO_ROOT, runCliDifferential, seedFiles } from '../../helpers/cli-differential';
import { createFakeBin } from '../../helpers/fake-bin';
import { removeTempRoots } from '../../helpers/temp-home';

afterEach(removeTempRoots);

test.skipIf(process.platform !== 'win32')(
  'doctor recognizes an enabled Oh My Pi package independently of Pi',
  () => {
    const result = runCliDifferential({
      args: ['doctor', '--json', '--skip-update-check'],
      seed: (side) => {
        const root = 'home/.omp/plugins';
        const plugin = { version: pkg.version, enabledFeatures: null, enabled: true };
        const path = join(side.root, root, 'node_modules', pkg.name);
        seedFiles(side, {
          [`${root}/package.json`]: JSON.stringify({
            name: 'omp-plugins',
            private: true,
            dependencies: { [pkg.name]: pkg.version },
          }),
          [`${root}/omp-plugins.lock.json`]: JSON.stringify({
            plugins: { [pkg.name]: plugin },
            settings: {},
          }),
          [`${root}/node_modules/${pkg.name}/package.json`]: JSON.stringify(pkg),
        });
        cpSync(join(REPO_ROOT, 'dist'), join(path, 'dist'), { recursive: true });
        createFakeBin(side.root, [
          { command: 'omp', args: ['--version'], stdout: 'omp/19.9.1\n' },
          {
            command: 'omp',
            args: ['plugin', 'list', '--json'],
            stdout: JSON.stringify({
              npm: [
                { ...plugin, path, name: pkg.name, manifest: { ...pkg.pi, version: pkg.version } },
              ],
              marketplace: [],
            }),
          },
        ]);
      },
    });
    const report = JSON.parse(result.stdout) as DoctorReport;
    expect(report.hooks.find((hook) => hook.platform === 'pi')?.configured).toBe(false);
    expect(report.hooks.filter((hook) => hook.configured)).toHaveLength(1);
  },
);
