import { describe, expect, test } from 'bun:test';
import { getBuiltInToolRefusal } from '@/hosts/built-in-tools';

describe('built-in file tools', () => {
  for (const name of ['read', 'Write', 'apply_patch', 'Grep', 'glob']) {
    test(`${name} is refused as a file tool`, () => {
      expect(getBuiltInToolRefusal(name)).toBe(
        `"${name}" is a built-in file tool, and is already analyzed. Built-in tools cannot be declared.`,
      );
    });
  }
});

for (const name of ['ops_bash', 'shell', 'terminal', 'exec', 'Bash']) {
  test(`${name} is not refused`, () => {
    expect(getBuiltInToolRefusal(name)).toBeUndefined();
  });
}
