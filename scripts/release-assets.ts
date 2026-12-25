#!/usr/bin/env bun

import { readFileSync } from 'node:fs';
import { requiredArgument } from './release-state';

interface ReleaseAssetState {
  draft: boolean;
  prerelease: boolean;
  assets: readonly string[];
}

export function planReleaseAssets(state: ReleaseAssetState, expectedAssets: readonly string[]) {
  if (state.prerelease) throw new Error('Existing GitHub release must not be a prerelease');
  if (new Set(state.assets).size !== state.assets.length) {
    throw new Error('Existing GitHub release has a duplicate asset');
  }
  const unexpected = state.assets.filter((asset) => !expectedAssets.includes(asset));
  if (unexpected.length > 0) {
    throw new Error(`Existing GitHub release has an unexpected asset: ${unexpected.join(', ')}`);
  }
  return {
    finalizeDraft: state.draft,
    missing: expectedAssets.filter((asset) => !state.assets.includes(asset)).toSorted(),
    present: state.assets.toSorted(),
  };
}

if (import.meta.main) {
  const release = JSON.parse(readFileSync(requiredArgument('--state'), 'utf8')) as {
    draft?: unknown;
    prerelease?: unknown;
    assets?: Array<{ name?: unknown }>;
  };
  if (typeof release.draft !== 'boolean' || typeof release.prerelease !== 'boolean') {
    throw new Error('Release state has invalid draft or prerelease metadata');
  }
  const assets = (release.assets ?? []).map((asset) => {
    if (typeof asset.name === 'string') return asset.name;
    throw new Error('Release state has an invalid asset name');
  });
  const expected = process.argv.flatMap((value, index) =>
    value === '--expected' && process.argv[index + 1] ? [process.argv[index + 1] as string] : [],
  );
  if (expected.length === 0) throw new Error('--expected is required');
  console.log(
    JSON.stringify(
      planReleaseAssets({ draft: release.draft, prerelease: release.prerelease, assets }, expected),
    ),
  );
}
