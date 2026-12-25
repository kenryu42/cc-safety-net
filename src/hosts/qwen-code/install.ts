import { join } from 'node:path';
import type { Environment } from '@/core/environment';
import {
  installManagedHook,
  readHooksConfig,
  uninstallManagedHook,
} from '@/hosts/install/hooks-config-file';
import type { InstallResult } from '@/hosts/install/types';
import { managedHookCommands } from '@/hosts/managed-command';

export const QWEN_CODE_MANAGED_HOOK = {
  configName: 'Qwen Code settings',
  command: managedHookCommands['qwen-code'],
  timeout: 30,
  handlerFields: { onFailure: 'block' },
};

export function getQwenCodeSettingsPath(environment: Environment): string {
  return join(environment.env.get('QWEN_HOME') || join(environment.home, '.qwen'), 'settings.json');
}

export function readQwenCodeSettings(settingsPath: string) {
  return readHooksConfig(QWEN_CODE_MANAGED_HOOK.configName, settingsPath);
}

export function installQwenCode(environment: Environment): InstallResult {
  return installManagedHook(getQwenCodeSettingsPath(environment), QWEN_CODE_MANAGED_HOOK);
}

export function uninstallQwenCode(environment: Environment): InstallResult {
  return uninstallManagedHook(getQwenCodeSettingsPath(environment), QWEN_CODE_MANAGED_HOOK);
}
