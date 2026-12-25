import { afterEach, describe, expect, spyOn, test } from 'bun:test';
import { join } from 'node:path';
import type { PolicyFilesystemLabel } from '@/core/io/safe-read';
import { getScopePaths, type ScopePaths } from '@/rules-manager/paths';
import type { SyncRulesConfigOptions } from '@/rules-manager/types';
import {
  createTempRoot,
  environmentFor,
  isolationEnv,
  removeTempRoots,
} from '../helpers/temp-home';

afterEach(removeTempRoots);

function scopeOf(paths: ScopePaths) {
  return {
    configDir: paths.configDir,
    configPath: paths.configPath,
    lockPath: paths.lockPath,
    root: paths.filesystemScope.root,
    label: paths.filesystemScope.label,
    configTarget: paths.configTarget.path,
    lockTarget: paths.lockTarget.path,
  };
}

function withCwd<T>(cwd: string, run: () => T): T {
  const spy = spyOn(process, 'cwd').mockReturnValue(cwd);
  try {
    return run();
  } finally {
    spy.mockRestore();
  }
}

function scopeFixture(label: string) {
  const root = createTempRoot(`${label}-ported-`);
  const home = join(root, 'home');
  return { root, home, project: join(root, 'project'), values: isolationEnv(home) };
}

const ROWS: Array<{
  name: string;
  options: (root: string) => SyncRulesConfigOptions;
  configDir: (root: string) => string;
  root: (root: string) => string;
  label: 'project policy' | 'user policy';
}> = [
  {
    name: 'the project scope under the working directory',
    options: (root) => ({ cwd: join(root, 'project') }),
    configDir: (root) => join(root, 'project', '.cc-safety-net', 'rules'),
    root: (root) => join(root, 'project'),
    label: 'project policy',
  },
  {
    name: 'the user scope under the relocated safety-net home',
    options: (root) => ({ cwd: join(root, 'project'), global: true }),
    configDir: (root) => join(root, 'home', '.cc-safety-net', 'rules'),
    root: (root) => join(root, 'home', '.cc-safety-net'),
    label: 'user policy',
  },
  {
    name: 'an explicit user config path',
    options: (root) => ({
      cwd: join(root, 'project'),
      global: true,
      userConfigPath: join(root, 'elsewhere', 'rules', 'rule.json'),
    }),
    configDir: (root) => join(root, 'elsewhere', 'rules'),
    root: (root) => join(root, 'elsewhere'),
    label: 'user policy',
  },
  {
    name: 'an explicit user config directory',
    options: (root) => ({
      cwd: join(root, 'project'),
      global: true,
      userConfigDir: join(root, 'elsewhere', 'rules'),
    }),
    configDir: (root) => join(root, 'elsewhere', 'rules'),
    root: (root) => join(root, 'elsewhere'),
    label: 'user policy',
  },
  {
    name: 'a project config inside the working directory',
    options: (root) => ({
      cwd: join(root, 'project'),
      projectConfigPath: join(root, 'project', 'nested', 'rules', 'rule.json'),
    }),
    configDir: (root) => join(root, 'project', 'nested', 'rules'),
    root: (root) => join(root, 'project'),
    label: 'project policy',
  },
  {
    name: 'a project config outside the working directory',
    options: (root) => ({
      cwd: join(root, 'project'),
      projectConfigPath: join(root, 'sibling', '.cc-safety-net', 'rules', 'rule.json'),
    }),
    configDir: (root) => join(root, 'sibling', '.cc-safety-net', 'rules'),
    root: (root) => join(root, 'sibling', '.cc-safety-net'),
    label: 'project policy',
  },
];

function scopeIn(configDir: string, root: string, label: PolicyFilesystemLabel) {
  const configPath = join(configDir, 'rule.json');
  const lockPath = join(configDir, 'rule.lock');
  return {
    configDir,
    configPath,
    lockPath,
    configTarget: configPath,
    lockTarget: lockPath,
    root,
    label,
  };
}

describe('getScopePaths resolves the scope the shipped module resolves', () => {
  test.each(ROWS)('$name', (row) => {
    const fixture = scopeFixture('scope-paths');
    expect(
      scopeOf(
        getScopePaths(environmentFor(fixture.home, fixture.values), row.options(fixture.root)),
      ),
    ).toEqual(scopeIn(row.configDir(fixture.root), row.root(fixture.root), row.label));
  });

  test('an omitted working directory falls back to the process one', () => {
    const fixture = scopeFixture('scope-paths-cwd');
    expect(
      withCwd(fixture.project, () =>
        scopeOf(getScopePaths(environmentFor(fixture.home, fixture.values), {})),
      ),
    ).toEqual(
      scopeIn(join(fixture.project, '.cc-safety-net', 'rules'), fixture.project, 'project policy'),
    );
  });
});
