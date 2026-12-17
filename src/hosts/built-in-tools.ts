import { getNonCommandToolInputKind } from '@/core/tool-input';

export function getBuiltInToolRefusal(name: string): string | undefined {
  if (getNonCommandToolInputKind(name) !== 'unknown') {
    return `"${name}" is a built-in file tool, and is already analyzed. Built-in tools cannot be declared.`;
  }
  return undefined;
}
