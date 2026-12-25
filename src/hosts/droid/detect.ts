import { stripJsonComments } from '@/core/io/jsonc';
import { type DetectContext, type HookDetection, readHookConfig } from '@/hosts/detect/context';
import { DROID_HOOK_COMMAND, DROID_HOOK_TIMEOUT, getDroidHooksPath } from '@/hosts/droid/install';
import { findManagedEntry, managedEntryDriftErrors } from '@/hosts/install/pre-tool-use-entries';

export function detect(context: DetectContext): HookDetection {
  const configPath = getDroidHooksPath(context.environment);

  const config = readHookConfig<unknown>('droid', 'Factory Droid', configPath, (raw) =>
    JSON.parse(stripJsonComments(raw)),
  );
  if ('status' in config) return config;
  const parsed = config.value;
  const preToolUse =
    typeof parsed === 'object' && parsed !== null && 'PreToolUse' in parsed
      ? parsed.PreToolUse
      : undefined;
  const entry = findManagedEntry(Array.isArray(preToolUse) ? preToolUse : [], DROID_HOOK_COMMAND);
  if (!entry) {
    return { platform: 'droid', status: 'n/a', configPath };
  }

  const errors = [
    ...(entry.commandRegex === undefined || entry.commandRegex === ''
      ? []
      : ['Managed hook has a "commandRegex" that narrows coverage; reinstall to repair']),
    ...managedEntryDriftErrors(entry, DROID_HOOK_COMMAND, DROID_HOOK_TIMEOUT),
  ];
  return {
    platform: 'droid',
    status: 'configured',
    method: 'hook config',
    configPath,
    errors: errors.length > 0 ? errors : undefined,
  };
}
