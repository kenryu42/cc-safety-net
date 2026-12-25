import { writeTree } from './fixture-tree';

export const manifestPaths = [
  'package.json',
  '.claude-plugin/plugin.json',
  '.codex-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
  'kimi.plugin.json',
];

export function writeManifests(root: string, packageJson: string, pluginJson: string) {
  writeTree(
    root,
    Object.fromEntries(
      manifestPaths.map((path) => [path, path === 'package.json' ? packageJson : pluginJson]),
    ),
  );
}
