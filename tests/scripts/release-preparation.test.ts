import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { updateReleaseManifests } from '../../scripts/prepare-release-files';
import { withTempDir } from '../helpers';
import { manifestPaths, writeManifests } from '../helpers/release-manifests';

describe('release file preparation', () => {
  test('updates package and all repository plugin versions together', async () => {
    await withTempDir('cc-safety-net-prepare-', (directory) => {
      const initial = '{"name":"fixture","version":"1.0.0"}\n';
      writeManifests(directory, initial, initial);

      updateReleaseManifests(directory, '2.0.0');

      for (const path of manifestPaths) {
        expect(JSON.parse(readFileSync(join(directory, path), 'utf8')).version).toBe('2.0.0');
      }
    });
  });

  test('changes only the version and keeps the committed formatting', async () => {
    await withTempDir('cc-safety-net-prepare-', (directory) => {
      const formatted =
        '{\n  "name": "fixture",\n  "version": "1.0.0",\n  "keywords": ["kimi-code", "security"]\n}\n';
      writeManifests(directory, formatted, formatted);

      updateReleaseManifests(directory, '2.0.0');

      for (const path of [
        'kimi.plugin.json',
        '.codex-plugin/plugin.json',
        '.cursor-plugin/plugin.json',
      ]) {
        expect(readFileSync(join(directory, path), 'utf8')).toBe(
          formatted.replace('"version": "1.0.0"', '"version": "2.0.0"'),
        );
      }
    });
  });

  test('includes the Codex manifest in the prepared release artifact', () => {
    const workflow = readFileSync(
      join(import.meta.dir, '..', '..', '.github', 'workflows', 'prepare-release.yml'),
      'utf8',
    );
    const artifactCommand = workflow
      .split('\n')
      .find((line) => line.includes('tar -czf "$RUNNER_TEMP/prepared-release.tgz"'));

    expect(artifactCommand?.split(' ')).toContain('.codex-plugin/plugin.json');
    expect(artifactCommand?.split(' ')).toContain('.cursor-plugin/plugin.json');
  });
});
