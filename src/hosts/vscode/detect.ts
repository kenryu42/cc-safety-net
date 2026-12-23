import { join } from 'node:path';
import { detect as detectCopilotCli } from '@/hosts/copilot-cli/detect';
import {
  type DetectContext,
  type HookDetection,
  readRecord,
  readStateFile,
} from '@/hosts/detect/context';

const VSCODE_PLUGIN_NAME = 'cc-safety-net';
export const VSCODE_COPILOT_PLUGIN_METHOD = 'Copilot CLI plugin';

function _pathSegments(value: unknown) {
  return typeof value === 'string' ? value.split('/') : [];
}

export function detect(context: DetectContext): HookDetection {
  const installedPath = join(
    context.environment.home,
    '.vscode',
    'agent-plugins',
    'installed.json',
  );
  const installed = readStateFile(installedPath);
  if (installed.kind === 'unreadable') return { platform: 'vscode', status: 'not-inspected' };

  const plugins = installed.kind === 'ok' ? readRecord(installed.value, 'installed') : undefined;
  if (
    Array.isArray(plugins) &&
    plugins.some(
      (plugin) =>
        readRecord(plugin, 'name') === VSCODE_PLUGIN_NAME ||
        _pathSegments(readRecord(plugin, 'relativePath')).includes(VSCODE_PLUGIN_NAME),
    )
  )
    return {
      platform: 'vscode',
      status: 'configured',
      method: 'plugin config',
      configPath: installedPath,
    };

  const copilotCli = detectCopilotCli(context);
  if (
    context.vscodeVersion &&
    copilotCli.status === 'configured' &&
    copilotCli.method === 'plugin config'
  )
    return {
      platform: 'vscode',
      status: 'configured',
      method: VSCODE_COPILOT_PLUGIN_METHOD,
      configPath: copilotCli.configPath,
    };

  return { platform: 'vscode', status: 'n/a' };
}
