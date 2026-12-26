import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { atomicWriteFile } from '@/core/io/atomic-write';
import { stripJsonComments } from '@/core/io/jsonc';
import { isRecord } from '@/core/is-record';
import {
  canonicalPreToolUseEntry,
  isInstalledOnceCanonically,
  userHandlerFields,
  withoutManagedHandlers,
} from '@/hosts/install/pre-tool-use-entries';
import type { InstallResult } from '@/hosts/install/types';

type HooksConfig = {
  config: Record<string, unknown>;
  hooks: Record<string, unknown>;
  preToolUse: unknown[];
};

type ManagedHook = {
  configName: string;
  command: string;
  timeout: number;
  userHandlerFieldNames?: readonly string[];
};

const MISSING_CONFIG: HooksConfig = { config: {}, hooks: {}, preToolUse: [] };

function readJson(path: string): { ok: true; value: unknown } | { ok: false; message: string } {
  try {
    return { ok: true, value: JSON.parse(stripJsonComments(readFileSync(path, 'utf-8'))) };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : String(error) };
  }
}

export function readHooksConfig(configName: string, configPath: string): HooksConfig | string {
  const parsed = readJson(configPath);
  if (!parsed.ok) return `Failed to parse ${configName} ${configPath}: ${parsed.message}`;
  const config = parsed.value;
  if (!isRecord(config)) return `${configName} ${configPath} must be a JSON object`;
  const hooks = config.hooks === undefined ? {} : config.hooks;
  if (!isRecord(hooks)) return `${configName} ${configPath} "hooks" must be an object`;
  const preToolUse = hooks.PreToolUse === undefined ? [] : hooks.PreToolUse;
  if (!Array.isArray(preToolUse)) {
    return `${configName} ${configPath} "hooks.PreToolUse" must be an array`;
  }
  return { config, hooks, preToolUse };
}

function readHooksConfigOrThrow(configName: string, configPath: string): HooksConfig {
  const read = readHooksConfig(configName, configPath);
  if (typeof read === 'string') throw new Error(read);
  return read;
}

function writeHooksConfig(configPath: string, read: HooksConfig, preToolUse: unknown[]): void {
  const config = { ...read.config, hooks: { ...read.hooks, PreToolUse: preToolUse } };
  atomicWriteFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
}

export function installManagedHook(configPath: string, managed: ManagedHook): InstallResult {
  const read = existsSync(configPath)
    ? readHooksConfigOrThrow(managed.configName, configPath)
    : MISSING_CONFIG;
  const userFields = userHandlerFields(
    read.preToolUse,
    managed.command,
    managed.userHandlerFieldNames ?? [],
  );
  if (isInstalledOnceCanonically(read.preToolUse, managed.command, managed.timeout, userFields)) {
    return { path: configPath, alreadyInstalled: true };
  }

  mkdirSync(dirname(configPath), { recursive: true });
  writeHooksConfig(configPath, read, [
    ...withoutManagedHandlers(read.preToolUse, managed.command),
    canonicalPreToolUseEntry(managed.command, managed.timeout, userFields),
  ]);
  return { path: configPath, alreadyInstalled: false };
}

export function uninstallManagedHook(configPath: string, managed: ManagedHook): InstallResult {
  if (!existsSync(configPath)) return { path: configPath, alreadyInstalled: false };

  const read = readHooksConfigOrThrow(managed.configName, configPath);
  const stripped = withoutManagedHandlers(read.preToolUse, managed.command);
  if (JSON.stringify(stripped) === JSON.stringify(read.preToolUse)) {
    return { path: configPath, alreadyInstalled: false };
  }

  writeHooksConfig(configPath, read, stripped);
  return { path: configPath, alreadyInstalled: true };
}
