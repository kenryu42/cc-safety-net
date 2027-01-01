import { join } from 'node:path';
import { type DetectContext, type HookDetection, lstatOrUndefined } from '@/hosts/detect/context';
import { getVibeHome, readVibeHooks } from './config';

export function detect({ environment, cwd }: DetectContext): HookDetection {
  const configPath = join(getVibeHome(environment), 'hooks.toml');
  const result = readVibeHooks(configPath);
  if (!('value' in result)) return result;
  const platform = 'mistral-vibe';
  const method = 'hook config';
  const { hook, conflict, active } = result.value;
  if (!hook) return { platform, status: 'n/a', configPath };
  if (conflict)
    return {
      platform,
      status: 'n/a',
      configPath,
      errors: [`Another hook named cc-safety-net exists in ${configPath}`],
    };
  if (!active)
    return {
      platform,
      status: 'disabled',
      method,
      configPath,
      errors: [`The cc-safety-net hook in ${configPath} must run on pre_tool for all tools`],
    };
  const configured: HookDetection = { platform, status: 'configured', method, configPath };
  const projectPath = join(cwd, '.vibe', 'hooks.toml');
  const info = projectPath === configPath ? undefined : lstatOrUndefined(projectPath);
  if (!info) return configured;
  const project = info.isFile() ? readVibeHooks(projectPath) : undefined;
  if (!project || !('value' in project))
    return {
      ...configured,
      errors: [
        `Could not inspect project hooks in ${projectPath}. A hook named cc-safety-net may shadow the user hook when this workspace is trusted`,
      ],
    };
  if (!project.value.hook) return configured;
  return {
    ...configured,
    errors: [
      `The project hook named cc-safety-net in ${projectPath} shadows the user hook when this workspace is trusted`,
    ],
  };
}
