import { helpOption } from '@/cli/args';
import type { Command } from './types';

export const statusCommand = {
  name: 'status' as const,
  description: 'Show what the runtime is enforcing right now',
  usage: 'status',
  options: [helpOption()],
  examples: ['cc-safety-net status'],
} satisfies Command;
