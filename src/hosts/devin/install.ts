import { join } from 'node:path';
import type { Environment } from '@/core/environment';
import {
  installManagedHook,
  readHooksConfig,
  uninstallManagedHook,
} from '@/hosts/install/hooks-config-file';
import type { InstallResult } from '@/hosts/install/types';
import { managedHookCommands } from '@/hosts/managed-command';

export const DEVIN_HOOK_COMMAND = managedHookCommands.devin;
export const DEVIN_HOOK_TIMEOUT = 30;

const DEVIN_MANAGED_HOOK = {
  configName: 'Devin CLI config',
  command: DEVIN_HOOK_COMMAND,
  timeout: DEVIN_HOOK_TIMEOUT,
};

export function getDevinConfigPath(environment: Environment, platform = process.platform): string {
  const configHome =
    platform === 'win32'
      ? environment.env.get('APPDATA') || join(environment.home, 'AppData', 'Roaming')
      : environment.env.get('XDG_CONFIG_HOME') || join(environment.home, '.config');
  return join(configHome, 'devin', 'config.json');
}

export function readDevinConfig(configPath: string) {
  return readHooksConfig(DEVIN_MANAGED_HOOK.configName, configPath);
}

export function installDevin(environment: Environment): InstallResult {
  return installManagedHook(getDevinConfigPath(environment), DEVIN_MANAGED_HOOK);
}

export function uninstallDevin(environment: Environment): InstallResult {
  return uninstallManagedHook(getDevinConfigPath(environment), DEVIN_MANAGED_HOOK);
}
