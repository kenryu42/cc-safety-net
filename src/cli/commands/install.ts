import { helpOption } from '@/cli/args';
import { getIntegrationDisplayName, installIntegrationMetadata } from '@/hosts/catalog';
import type { Command } from './types';

function integrationCommand<Name extends 'install' | 'uninstall'>(name: Name) {
  const action = name === 'install' ? 'Install' : 'Uninstall';
  const command = `cc-safety-net ${name}`;
  return {
    name,
    description: `${action} CC Safety Net ${name === 'install' ? 'into' : 'from'} a coding agent CLI`,
    usage: `${name} [TARGET_FLAG]`,
    options: [
      ...installIntegrationMetadata.map((integration) => ({
        flags: integration.flag,
        description: `${action} ${getIntegrationDisplayName(integration.id)} ${integration.artifactKind}`,
      })),
      helpOption(),
    ],
    examples: [
      command,
      ...installIntegrationMetadata.map((integration) => `${command} ${integration.flag}`),
    ],
  } satisfies Command;
}

export const installCommand = integrationCommand('install');
export const uninstallCommand = integrationCommand('uninstall');

export const updateCommand = {
  name: 'update' as const,
  description: 'Update every installed CC Safety Net integration to the latest version',
  usage: 'update',
  options: [helpOption()],
  examples: ['cc-safety-net update'],
} satisfies Command;
