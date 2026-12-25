#!/usr/bin/env bun
import { renameSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { AMP_PLUGIN_ENTRY } from '../src/hosts/amp/artifact';
import { isPublicDeclarationOutput } from './build-output';
import { buildAmpBundle, buildOpenClawBundle, buildRuntimeBundles } from './build-runtime';
import { formatSubprocessFailure } from './subprocess-output';
import { verifyBuildArtifacts } from './verify-build';

for (const [label, build] of [
  ['Build', buildRuntimeBundles],
  ['Amp bundle', buildAmpBundle],
  ['OpenClaw bundle', buildOpenClawBundle],
] as const) {
  const result = await build('dist');
  if (result.success) continue;
  console.error(`${label} failed:`);
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

const typesResult = Bun.spawnSync(['bun', 'run', 'build:types']);
if (typesResult.exitCode !== 0) {
  console.error(formatSubprocessFailure('build:types', typesResult));
  process.exit(1);
}

for await (const path of new Bun.Glob('dist/**/*.d.ts').scan('.')) {
  if (!isPublicDeclarationOutput(path)) await Bun.file(path).delete();
}
for (const name of ['index', 'api', 'opencode-v2']) {
  renameSync(join('dist', 'entries', `${name}.d.ts`), join('dist', `${name}.d.ts`));
}

await Bun.$`chmod 755 dist/bin/cc-safety-net.js`;
await verifyBuildArtifacts();
for (const path of [
  'dist/index.js',
  'dist/cli.js',
  'dist/bin/cc-safety-net.js',
  'dist/bin/hook.js',
  'dist/pi/index.js',
  `dist/amp/${AMP_PLUGIN_ENTRY}`,
  'dist/openclaw/cc-safety-net/index.js',
]) {
  console.log(`  ${path.padEnd(25)}  ${(statSync(path).size / 1024).toFixed(2)} KB`);
}
console.log('  ✓ Build verification passed');
