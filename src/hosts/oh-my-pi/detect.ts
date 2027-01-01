import { join } from 'node:path';
import {
  type DetectContext,
  type HookDetection,
  readRecord,
  readStateFile,
} from '@/hosts/detect/context';

export function detect(context: DetectContext): HookDetection {
  const lockPath = join(context.environment.home, '.omp', 'plugins', 'omp-plugins.lock.json');
  const lock = readStateFile(lockPath);
  if (lock.kind === 'unreadable') return { platform: 'oh-my-pi', status: 'not-inspected' };
  if (lock.kind === 'missing') return { platform: 'oh-my-pi', status: 'n/a' };

  const plugin = readRecord(readRecord(lock.value, 'plugins'), 'cc-safety-net');
  if (plugin === undefined) return { platform: 'oh-my-pi', status: 'n/a' };

  if (readRecord(plugin, 'enabled') === false) {
    return {
      platform: 'oh-my-pi',
      status: 'disabled',
      method: 'plugin',
      configPath: lockPath,
      errors: ['cc-safety-net is installed but disabled in Oh My Pi plugins'],
    };
  }

  return { platform: 'oh-my-pi', status: 'configured', method: 'plugin', configPath: lockPath };
}
