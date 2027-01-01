import { destructiveCommandMatch } from '@/core/rules/destructive';
import type { DestructiveCommandRuleMatch } from '@/core/rules/types';

const REASON_PKILL_OPTION_AFTER_PATTERN =
  'On macOS and BSD, pkill treats every option written after the pattern as another pattern, which widens the match to unrelated processes. Put every option before the pattern.';

const LEADING_SIGNAL =
  /^-(?:\d+|(?:SIG)?(?:HUP|INT|QUIT|ILL|TRAP|ABRT|EMT|FPE|KILL|BUS|SEGV|SYS|PIPE|ALRM|TERM|URG|STOP|TSTP|CONT|CHLD|TTIN|TTOU|IO|XCPU|XFSZ|VTALRM|PROF|WINCH|INFO|USR1|USR2))$/i;
const OPTION = /^-./;
const SHORT_VALUE_FLAG = /[FGMNOPUcdgjpqrstu]/;
const LONG_VALUE_OPTIONS = new Set([
  '--signal',
  '--queue',
  '--pgroup',
  '--group',
  '--older',
  '--pid',
  '--parent',
  '--session',
  '--terminal',
  '--euid',
  '--uid',
  '--pidfile',
  '--runstates',
  '--cgroup',
  '--ns',
  '--nslist',
  '--env',
]);

function takesNextValue(option: string) {
  return option.startsWith('--')
    ? LONG_VALUE_OPTIONS.has(option)
    : option.slice(1).search(SHORT_VALUE_FLAG) === option.length - 2;
}

function patternIndex(words: readonly string[]) {
  let index = 0;
  while (OPTION.test(words[index] ?? '') && words[index] !== '--') {
    index += takesNextValue(words[index] ?? '') ? 2 : 1;
  }
  return index;
}

export function analyzePkillCommandMatch(
  head: string,
  tokens: readonly string[],
): DestructiveCommandRuleMatch | null {
  if (head !== 'pkill') return null;
  const words = tokens.slice(LEADING_SIGNAL.test(tokens[1] ?? '') ? 2 : 1);
  const pattern = patternIndex(words);
  return words[pattern] !== '--' && words.slice(pattern + 1).some((word) => word.startsWith('-'))
    ? destructiveCommandMatch('pkill.option-after-pattern', REASON_PKILL_OPTION_AFTER_PATTERN)
    : null;
}
