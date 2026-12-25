import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Environment } from '@/core/environment';
import { stripJsonComments } from '@/core/io/jsonc';
import { isRecord } from '@/core/is-record';
import { COPILOT_PLUGIN_DIR, COPILOT_PLUGIN_ID } from '@/hosts/copilot-cli/plugin-id';
import {
  type DetectContext,
  type HookDetection,
  readRecord,
  readStateFile,
} from '@/hosts/detect/context';

interface CopilotHookEntry {
  type?: string;
  bash?: string;
  powershell?: string;
  command?: string;
  exec?: string;
  args?: string[];
}

interface CopilotHookConfig {
  disableAllHooks?: boolean;
  hooks?: {
    preToolUse?: CopilotHookEntry[];
  };
}

interface CopilotInlineConfigSource {
  path: string;
  config: CopilotHookConfig;
}

interface CopilotDetectionState {
  activeConfigPaths: string[];
  repoInlineSources: (CopilotInlineConfigSource | undefined)[];
  disabledBy?: string;
}

function _isSafetyNetCopilotCommand(command: string | undefined): boolean {
  if (!command?.includes('cc-safety-net')) return false;
  return /(^|\s)hook\s+(?:[^\s]+\s+)*(--copilot-cli|-cp)(\s|$)/.test(command);
}

function _isAtLeastVersion(
  version: string | null | undefined,
  threshold: readonly [number, number, number],
): boolean | null {
  if (!version) return null;

  const match = version.match(/(\d+)\.(\d+)\.(\d+)/);
  if (!match) return null;

  const parsed = [Number(match[1]), Number(match[2]), Number(match[3])];
  for (let index = 0; index < threshold.length; index++) {
    const left = parsed[index] ?? 0;
    const right = threshold[index] ?? 0;
    if (left !== right) return left > right;
  }

  return true;
}

function _supportsCopilotUserHookFiles(version: string | null | undefined): boolean | null {
  return _isAtLeastVersion(version, [0, 0, 422]);
}

function _supportsCopilotInlineHooks(version: string | null | undefined): boolean | null {
  return _isAtLeastVersion(version, [1, 0, 8]);
}

export function _getCopilotConfigHome(environment: Environment): string {
  return environment.env.get('COPILOT_HOME') || join(environment.home, '.copilot');
}

function _hasActiveSafetyNetCopilotHookFile(config: CopilotHookConfig): boolean {
  return config.disableAllHooks !== true && _hasSafetyNetCopilotHook(config);
}

function _hasSafetyNetCopilotHook(config: CopilotHookConfig): boolean {
  const preToolUseHooks = config.hooks?.preToolUse ?? [];
  return preToolUseHooks.some((hook) => {
    if (hook.type !== undefined && hook.type !== 'command') return false;
    return (
      _isSafetyNetCopilotCommand(hook.command) ||
      _isSafetyNetCopilotCommand(hook.bash) ||
      _isSafetyNetCopilotCommand(hook.powershell) ||
      _isSafetyNetCopilotCommand(hook.exec && [hook.exec, ...(hook.args ?? [])].join(' '))
    );
  });
}

function _isStringOrAbsent(value: unknown): value is string | undefined {
  return value === undefined || typeof value === 'string';
}

function _isStringArrayOrAbsent(value: unknown): value is string[] | undefined {
  return (
    value === undefined || (Array.isArray(value) && value.every((item) => typeof item === 'string'))
  );
}

function _isCopilotHookConfig(config: unknown): config is CopilotHookConfig {
  if (!isRecord(config)) return false;
  if (config.disableAllHooks !== undefined && typeof config.disableAllHooks !== 'boolean') {
    return false;
  }
  if (config.hooks === undefined) return true;
  if (!isRecord(config.hooks)) return false;
  const preToolUse = config.hooks.preToolUse;
  if (preToolUse === undefined) return true;
  return (
    Array.isArray(preToolUse) &&
    preToolUse.every(
      (entry) =>
        isRecord(entry) &&
        _isStringOrAbsent(entry.type) &&
        _isStringOrAbsent(entry.command) &&
        _isStringOrAbsent(entry.bash) &&
        _isStringOrAbsent(entry.powershell) &&
        _isStringOrAbsent(entry.exec) &&
        _isStringArrayOrAbsent(entry.args),
    )
  );
}

function _readCopilotConfigFile(
  configPath: string,
  errors?: string[],
): CopilotHookConfig | undefined {
  try {
    const parsed: unknown = JSON.parse(stripJsonComments(readFileSync(configPath, 'utf-8')));
    if (!_isCopilotHookConfig(parsed)) {
      errors?.push(
        `Invalid hook config ${configPath}: hooks.preToolUse must be an array of hook objects`,
      );
      return undefined;
    }
    return parsed;
  } catch (e) {
    errors?.push(`Failed to parse ${configPath}: ${e instanceof Error ? e.message : String(e)}`);
    return undefined;
  }
}

function _listJsonFiles(dirPath: string, errors?: string[]): string[] {
  try {
    return readdirSync(dirPath)
      .filter((name) => name.endsWith('.json'))
      .sort((a, b) => a.localeCompare(b));
  } catch (e) {
    errors?.push(`Failed to read ${dirPath}: ${e instanceof Error ? e.message : String(e)}`);
    return [];
  }
}

function _collectSafetyNetCopilotHookFiles(dirPath: string, errors: string[]): string[] {
  if (!existsSync(dirPath)) return [];

  const matches: string[] = [];
  for (const filename of _listJsonFiles(dirPath, errors)) {
    const configPath = join(dirPath, filename);
    const config = _readCopilotConfigFile(configPath, errors);
    if (config && _hasActiveSafetyNetCopilotHookFile(config)) {
      matches.push(configPath);
    }
  }

  return matches;
}

function _collectCopilotInlineConfig(
  configPath: string,
  errors?: string[],
): CopilotInlineConfigSource | undefined {
  if (!existsSync(configPath)) return undefined;

  const config = _readCopilotConfigFile(configPath, errors);
  if (!config) return undefined;

  return { path: configPath, config };
}

function _warnOnUnsupportedCopilotSource(
  errors: string[],
  version: string | null | undefined,
  sourceDescription: string,
  requiredVersion: string,
): void {
  if (version) {
    errors.push(
      `GitHub Copilot CLI ${version} does not support ${sourceDescription}; requires ${requiredVersion}+`,
    );
    return;
  }

  errors.push(
    `GitHub Copilot CLI version unavailable; skipping ${sourceDescription} because it requires ${requiredVersion}+`,
  );
}

function _resolveCopilotInlineDisableSource(
  precedence: readonly (CopilotInlineConfigSource | undefined)[],
): string | undefined {
  for (const source of precedence) {
    if (source?.config.disableAllHooks === true) return source.path;
    if (source?.config.disableAllHooks === false) return undefined;
  }

  return undefined;
}

function _checkCopilotEnabled(
  environment: Environment,
  cwd: string,
  copilotCliVersion: string | null | undefined,
  errors: string[],
): CopilotDetectionState {
  const configHome = _getCopilotConfigHome(environment);
  const repoHookDir = join(cwd, '.github', 'hooks');
  const userHookDir = join(configHome, 'hooks');
  const repoConfigDir = join(cwd, '.github', 'copilot');
  const repoClaudeDir = join(cwd, '.claude');
  const inlineSupport = _supportsCopilotInlineHooks(copilotCliVersion);
  const inlineErrors = inlineSupport === true ? errors : undefined;

  const repoInlineSources = [
    _collectCopilotInlineConfig(join(repoConfigDir, 'settings.local.json'), inlineErrors),
    _collectCopilotInlineConfig(join(repoConfigDir, 'settings.json'), inlineErrors),
    _collectCopilotInlineConfig(join(repoClaudeDir, 'settings.local.json'), inlineErrors),
    _collectCopilotInlineConfig(join(repoClaudeDir, 'settings.json'), inlineErrors),
  ];
  const userSettings = _collectCopilotInlineConfig(join(configHome, 'settings.json'), inlineErrors);
  const userInlineSources = [
    userSettings?.config.disableAllHooks === true ? undefined : userSettings,
  ];

  if (inlineSupport !== false) {
    const disableSource = _resolveCopilotInlineDisableSource(repoInlineSources);
    if (disableSource) {
      if (inlineSupport === null) {
        errors.push(
          `GitHub Copilot CLI version unavailable; treating disableAllHooks in ${disableSource} as active`,
        );
      }
      return { activeConfigPaths: [], repoInlineSources, disabledBy: disableSource };
    }
  }

  const repoHookPaths = _collectSafetyNetCopilotHookFiles(repoHookDir, errors);

  const userHookSupport = _supportsCopilotUserHookFiles(copilotCliVersion);
  const userHookErrors = userHookSupport === true ? errors : undefined;
  const userHookFiles = existsSync(userHookDir) ? _listJsonFiles(userHookDir, userHookErrors) : [];
  const userHookPaths: string[] = [];
  for (const filename of userHookFiles) {
    const configPath = join(userHookDir, filename);
    const config = _readCopilotConfigFile(configPath, userHookErrors);
    if (config && _hasActiveSafetyNetCopilotHookFile(config)) {
      userHookPaths.push(configPath);
    }
  }
  if (userHookSupport !== true && userHookPaths.length > 0) {
    _warnOnUnsupportedCopilotSource(
      errors,
      copilotCliVersion,
      `user hook files in ${userHookDir}`,
      '0.0.422',
    );
    userHookPaths.length = 0;
  }

  const inlineMatches: CopilotInlineConfigSource[] = [];

  for (const source of [...repoInlineSources, ...userInlineSources]) {
    if (!source) continue;
    if (!_hasSafetyNetCopilotHook(source.config)) continue;

    if (inlineSupport === true) {
      inlineMatches.push(source);
      continue;
    }

    _warnOnUnsupportedCopilotSource(
      errors,
      copilotCliVersion,
      'inline hook definitions in Copilot config files',
      '1.0.8',
    );
    break;
  }

  const matchedInlinePaths = (group: readonly (CopilotInlineConfigSource | undefined)[]) =>
    group
      .filter(
        (source): source is CopilotInlineConfigSource => !!source && inlineMatches.includes(source),
      )
      .map((source) => source.path);

  return {
    activeConfigPaths: [
      ...matchedInlinePaths(repoInlineSources),
      ...repoHookPaths,
      ...matchedInlinePaths(userInlineSources),
      ...userHookPaths,
    ],
    repoInlineSources,
  };
}

export function detect(context: DetectContext): HookDetection {
  const errors: string[] = [];
  const hooksCheck = _checkCopilotEnabled(
    context.environment,
    context.cwd,
    context.copilotCliVersion,
    errors,
  );

  if (hooksCheck.disabledBy) {
    return {
      platform: 'copilot-cli',
      status: 'disabled',
      method: 'hook config',
      configPath: hooksCheck.disabledBy,
      configPaths: [hooksCheck.disabledBy],
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  const configHome = _getCopilotConfigHome(context.environment);
  const pluginDir = join(configHome, 'installed-plugins', ...COPILOT_PLUGIN_DIR);
  const pluginInstalled = existsSync(pluginDir);
  const settingsPath = join(configHome, 'settings.json');
  const settings = readStateFile(settingsPath, stripJsonComments);
  const readPluginSwitch = (config: unknown) =>
    readRecord(readRecord(config, 'enabledPlugins'), COPILOT_PLUGIN_ID);
  const repoPluginSource = hooksCheck.repoInlineSources.find(
    (source) => typeof readPluginSwitch(source?.config) === 'boolean',
  );
  const pluginSource =
    repoPluginSource ??
    (settings.kind === 'ok' ? { path: settingsPath, config: settings.value } : undefined);

  if (pluginInstalled && !repoPluginSource && settings.kind === 'unreadable') {
    return { platform: 'copilot-cli', status: 'not-inspected' };
  }

  const pluginSwitchedOff =
    pluginInstalled &&
    pluginSource !== undefined &&
    readPluginSwitch(pluginSource.config) === false;
  if (pluginSwitchedOff && hooksCheck.activeConfigPaths.length === 0) {
    return {
      platform: 'copilot-cli',
      status: 'disabled',
      method: 'plugin config',
      configPath: pluginSource.path,
      errors: [`${COPILOT_PLUGIN_ID} is installed but not enabled in Copilot CLI`],
    };
  }

  const viaPlugin = pluginInstalled && !pluginSwitchedOff;
  if (viaPlugin || hooksCheck.activeConfigPaths.length > 0) {
    const primaryConfigPath = hooksCheck.activeConfigPaths[0];
    return {
      platform: 'copilot-cli',
      status: 'configured',
      method: viaPlugin ? 'plugin config' : 'hook config',
      configPath: primaryConfigPath ?? (viaPlugin ? pluginDir : undefined),
      configPaths:
        hooksCheck.activeConfigPaths.length > 0 ? hooksCheck.activeConfigPaths : undefined,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  return {
    platform: 'copilot-cli',
    status: 'n/a',
    errors: errors.length > 0 ? errors : undefined,
  };
}
