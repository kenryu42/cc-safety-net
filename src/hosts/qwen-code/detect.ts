import { existsSync } from 'node:fs';
import type { DetectContext, HookDetection } from '@/hosts/detect/context';
import { findManagedEntry, managedEntryDriftErrors } from '@/hosts/install/pre-tool-use-entries';
import {
  getQwenCodeSettingsPath,
  QWEN_CODE_MANAGED_HOOK,
  readQwenCodeSettings,
} from '@/hosts/qwen-code/install';

export function detect(context: DetectContext): HookDetection {
  const configPath = getQwenCodeSettingsPath(context.environment);
  if (!existsSync(configPath)) return { platform: 'qwen-code', status: 'n/a', configPath };

  const settings = readQwenCodeSettings(configPath);
  if (typeof settings === 'string') {
    return { platform: 'qwen-code', status: 'n/a', configPath, errors: [settings] };
  }

  const entry = findManagedEntry(settings.preToolUse, QWEN_CODE_MANAGED_HOOK.command);
  if (!entry) return { platform: 'qwen-code', status: 'n/a', configPath };

  if (settings.config.disableAllHooks === true) {
    return {
      platform: 'qwen-code',
      status: 'disabled',
      method: 'hook config',
      configPath,
      errors: [`"disableAllHooks" is true in ${configPath}, so Qwen Code runs no hooks`],
    };
  }

  const errors = managedEntryDriftErrors(
    entry,
    QWEN_CODE_MANAGED_HOOK.command,
    QWEN_CODE_MANAGED_HOOK.timeout,
    QWEN_CODE_MANAGED_HOOK.handlerFields,
  );
  return {
    platform: 'qwen-code',
    status: 'configured',
    method: 'hook config',
    configPath,
    errors: errors.length > 0 ? errors : undefined,
  };
}
