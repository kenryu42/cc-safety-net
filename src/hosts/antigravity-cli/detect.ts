import { join } from 'node:path';
import { isRecord } from '@/core/is-record';
import { getAntigravityHooksPath } from '@/hosts/antigravity-cli/hook';
import {
  type DetectContext,
  type HookDetection,
  readHookConfig,
  readStateFile,
} from '@/hosts/detect/context';

export const ANTIGRAVITY_PLUGIN_NAME = 'cc-safety-net';

const ANTIGRAVITY_HOOK_COMMAND_PATTERN =
  /cc-safety-net(?:\.js)?\s+hook\s+(?:[^\s]+\s+)*(?:--agy-cli|-ac)(\s|["']|$)/;

export function getAntigravityPluginDir(homeDir: string): string {
  return join(homeDir, '.gemini', 'config', 'plugins', ANTIGRAVITY_PLUGIN_NAME);
}

export function isAntigravityPluginDisabled(homeDir: string): boolean {
  const config = readStateFile(join(homeDir, '.gemini', 'config', 'config.json'));
  return (
    config.kind === 'ok' &&
    (
      config.value as {
        plugins?: Record<string, { enabled?: unknown } | null | undefined>;
      } | null
    )?.plugins?.[ANTIGRAVITY_PLUGIN_NAME]?.enabled === false
  );
}

function _findAntigravitySafetyNetHooks(
  config: unknown,
): Array<{ enabled: boolean; command: string }> {
  if (!isRecord(config)) return [];

  return Object.values(config).flatMap((definition) => {
    if (!isRecord(definition)) return [];

    const preToolUse = definition.PreToolUse;
    if (!Array.isArray(preToolUse)) return [];

    return preToolUse.flatMap((entry) => {
      if (!isRecord(entry)) return [];
      const hooks = entry.hooks;
      if (!Array.isArray(hooks)) return [];

      return hooks.flatMap((hook) => {
        if (!isRecord(hook)) return [];
        const command = hook.command;
        if (typeof command !== 'string' || !ANTIGRAVITY_HOOK_COMMAND_PATTERN.test(command)) {
          return [];
        }
        return [{ command, enabled: definition.enabled !== false }];
      });
    });
  });
}

function inspectHooksFile(
  configPath: string,
  method: 'plugin' | 'hook config',
  pluginEnabled: boolean,
): HookDetection {
  const config = readHookConfig('antigravity-cli', 'Antigravity', configPath, (raw) =>
    _findAntigravitySafetyNetHooks(JSON.parse(raw)),
  );
  if ('status' in config) return config;
  const matches = config.value;
  if (pluginEnabled && matches.some((match) => match.enabled)) {
    return { platform: 'antigravity-cli', status: 'configured', method, configPath };
  }

  if (matches.length > 0) {
    return { platform: 'antigravity-cli', status: 'disabled', method, configPath };
  }

  return { platform: 'antigravity-cli', status: 'n/a', configPath };
}

export function detect(context: DetectContext): HookDetection {
  const home = context.environment.home;
  const detections = [
    inspectHooksFile(
      join(getAntigravityPluginDir(home), 'hooks.json'),
      'plugin',
      !isAntigravityPluginDisabled(home),
    ),
    inspectHooksFile(getAntigravityHooksPath(home), 'hook config', true),
  ] as const;

  return (
    detections.find((detection) => detection.status === 'configured') ??
    detections.find((detection) => detection.status === 'disabled') ??
    detections.find((detection) => detection.errors !== undefined) ??
    detections[1]
  );
}
