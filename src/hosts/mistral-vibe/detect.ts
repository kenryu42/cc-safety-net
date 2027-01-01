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
  const projectPath = join(cwd, '.vibe', 'hooks.toml');
  const project =
    projectPath !== configPath && lstatOrUndefined(projectPath)?.isFile()
      ? readVibeHooks(projectPath)
      : undefined;
  const shadows =
    project &&
    'value' in project &&
    project.value.hook &&
    (project.value.conflict || !project.value.active);
  return {
    platform,
    status: 'configured',
    method,
    configPath,
    errors: shadows
      ? [
          `The project hook named cc-safety-net in ${projectPath} shadows the user hook when this workspace is trusted`,
        ]
      : undefined,
  };
}
