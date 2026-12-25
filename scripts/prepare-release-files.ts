#!/usr/bin/env bun

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { assertReleaseVersion, releaseManifests, requiredArgument } from './release-state';

export function updateReleaseManifests(cwd: string, requestedVersion: string): void {
  const version = assertReleaseVersion(requestedVersion);
  Object.values(releaseManifests).forEach((relativePath) => {
    const path = resolve(cwd, relativePath);
    writeFileSync(path, replaceVersionPreservingFormat(readFileSync(path, 'utf8'), version));
  });
}

function replaceVersionPreservingFormat(text: string, version: string) {
  return text.replace(/("version"\s*:\s*")[^"]+(")/, `$1${version}$2`);
}

if (import.meta.main) {
  updateReleaseManifests(process.cwd(), requiredArgument('--version'));
}
