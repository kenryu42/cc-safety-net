import { describe, expect, test } from 'bun:test';
import type { DestructiveCommandRuleMatch } from '@/core/rules/types';
import { analyzePkillCommandMatch } from '@/gate/analyzer/pkill';

const OPTION_AFTER_PATTERN: DestructiveCommandRuleMatch = {
  id: 'pkill.option-after-pattern',
  reason:
    'On macOS and BSD, pkill treats every option written after the pattern as another pattern, which widens the match to unrelated processes. Put every option before the pattern.',
  intent: 'use_alternative',
};

describe('analyzePkillCommandMatch', () => {
  test('matches an option written after the pattern', () => {
    const rows = [
      ['pkill', '-f', 'cat', '-U', '', '-x'],
      ['pkill', '-f', 'cat', '-x'],
      ['pkill', 'node', '-9'],
      ['pkill', 'node', '--signal', 'KILL'],
      ['pkill', '-TERM', 'node', '-f'],
      ['pkill', '-HUP', 'node', '-x'],
      ['pkill', '-int', 'node', '-x'],
      ['pkill', '-sigstop', 'node', '-x'],
      ['pkill', '-fU', '501', 'cat', '-x'],
      ['pkill', '-U501', 'cat', '-x'],
      ['pkill', '--uid', '501', 'cat', '-x'],
      ['pkill', '--uid=501', 'cat', '-x'],
      ['pkill', '', '-x'],
      ['pkill', 'cat', '--', '-x'],
      ['pkill', 'cat', '-'],
    ];
    for (const argv of rows) {
      expect(analyzePkillCommandMatch(argv[0] ?? '', argv), argv.join(' ')).toEqual(
        OPTION_AFTER_PATTERN,
      );
    }
  });

  test('allows every option before the pattern', () => {
    const rows = [
      ['pkill'],
      ['pkill', 'node'],
      ['pkill', '-f', '-x', '-U', '501', 'cat'],
      ['pkill', '-U', '501', '-x', 'cat'],
      ['pkill', '-U', '', '-x', 'cat'],
      ['pkill', '-9', '-f', 'vite dev'],
      ['pkill', '-SIGTERM', '-f', 'vite dev'],
      ['pkill', '-hup', 'node'],
      ['pkill', '-LF', 'server.pid', '-x'],
      ['pkill', '-c', '-u', 'root', '-f', 'node'],
      ['pkill', '-f', '--', '-weird'],
      ['pkill', '--', 'cat', '-x'],
      ['pkill', '--signal', 'KILL', '-f', 'node'],
      ['pkill', '--signal=KILL', 'node'],
      ['pkill', '-fU', '501', '-x'],
      ['pkill', '-t', 'ttys001', '-x'],
      ['pkill', 'node', 'vite'],
      ['pgrep', 'node', '-f'],
      ['killall', 'node', '-9'],
    ];
    for (const argv of rows) {
      expect(analyzePkillCommandMatch(argv[0] ?? '', argv), argv.join(' ')).toBeNull();
    }
  });
});
