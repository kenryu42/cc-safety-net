import { describe, expect, test } from 'bun:test';
import { parseShellArgv } from '@/core/shell/tokens';
import {
  extractDashCArg,
  extractShellStartupLoaderMetadata,
  isShellSyntaxCheck,
  type ShellStartupLoaderMetadata,
} from '@/gate/analyzer/shell-wrappers';

const label = (tokens: readonly string[]) => tokens.join(' ') || '(empty)';

describe('gate/analyzer/shell-wrappers', () => {
  test('the -c operand is the command string, wherever the option sits', () => {
    const rows: readonly { readonly tokens: readonly string[]; readonly arg: string | null }[] = [
      { tokens: [], arg: null },
      { tokens: ['bash'], arg: null },
      { tokens: ['bash', '-c', 'echo ok'], arg: 'echo ok' },
      { tokens: ['bash', '-c', '--', 'echo ok'], arg: 'echo ok' },
      { tokens: ['bash', '-lc', 'echo ok'], arg: 'echo ok' },
      { tokens: ['bash', '-lc', '--', 'echo ok'], arg: 'echo ok' },
      { tokens: ['sh', '-xc', 'rm -rf /'], arg: 'rm -rf /' },
      { tokens: ['bash', '-c'], arg: null },
      { tokens: ['bash', '-lc'], arg: null },
      { tokens: ['bash', '--', '-c', 'echo'], arg: 'echo' },
      { tokens: ['bash', '--rcfile', 'script'], arg: null },
      { tokens: ['bash', '-lc', '-x'], arg: null },
      { tokens: ['bash', '-c', '-x', 'echo hi'], arg: '-x' },
      { tokens: ['bash', '-l', '-c', 'echo ok'], arg: 'echo ok' },
      { tokens: ['bash', 'script.sh', '-c', 'not-a-command'], arg: 'not-a-command' },
      { tokens: ['ksh', '-o-c', 'echo hi'], arg: 'echo hi' },
    ];
    for (const row of rows) expect(extractDashCArg(row.tokens), label(row.tokens)).toBe(row.arg);
  });

  test('a no-exec flag marks a syntax check until a later `+n` clears it', () => {
    const rows: readonly { readonly tokens: readonly string[]; readonly check: boolean }[] = [
      { tokens: ['bash', '-n', '-c', 'rm -rf /'], check: true },
      { tokens: ['bash', '-nc', 'rm -rf /'], check: true },
      { tokens: ['bash', '-n', 'script.sh'], check: true },
      { tokens: ['bash', '-c', 'rm -rf /', '-n'], check: false },
      { tokens: ['bash', '-n', '+n', '-c', 'rm -rf /'], check: false },
      { tokens: ['bash', '-n', '--', '-c', 'x'], check: true },
      { tokens: ['bash', '--norc', '-n', '-c', 'x'], check: false },
      { tokens: ['zsh', '-onotify', '-c', 'echo hi'], check: false },
      { tokens: ['zsh', '-n', '-c', 'echo hi'], check: true },
      { tokens: ['ksh', '-onotify', '-c', 'echo hi'], check: false },
      { tokens: ['ksh', '-n', '-c', 'x'], check: true },
      { tokens: [], check: false },
      { tokens: ['bash'], check: false },
    ];
    for (const row of rows)
      expect(isShellSyntaxCheck(row.tokens), label(row.tokens)).toBe(row.check);
  });

  test('startup loading is reported per shell and per interactive mode', () => {
    const noStartup = {
      argvSource: null,
      argvSourceApplies: false,
      envName: null,
      envSourceApplies: false,
    };
    const bash = { ...noStartup, envName: 'BASH_ENV' } as const;
    const sh = { ...noStartup, envName: 'ENV' } as const;
    const rows: readonly {
      readonly tokens: readonly string[];
      readonly metadata: ShellStartupLoaderMetadata;
    }[] = [
      {
        tokens: ['bash', '--rcfile', 'profile', '-i'],
        metadata: {
          ...bash,
          argvSource: { kind: 'literal', value: 'profile' },
          argvSourceApplies: true,
        },
      },
      { tokens: ['bash', '--rcfile'], metadata: { ...bash, argvSource: { kind: 'absent' } } },
      { tokens: ['sh', '-i'], metadata: { ...sh, envSourceApplies: true } },
      { tokens: ['bash', '-c', 'echo hi'], metadata: { ...bash, envSourceApplies: true } },
      { tokens: ['bash', '-i', '-c', 'echo hi'], metadata: bash },
      {
        tokens: ['bash', '--init-file', 'first.sh', '--rcfile', 'second.sh', '-i', '-c', 'echo hi'],
        metadata: {
          ...bash,
          argvSource: { kind: 'literal', value: 'second.sh' },
          argvSourceApplies: true,
        },
      },
      { tokens: ['bash', '--rcfile=inline.sh', '-i', '-c', 'echo hi'], metadata: bash },
      { tokens: ['bash', '-i', '--rcfile', 'evil.sh', '-c', 'echo hi'], metadata: bash },
      { tokens: ['dash', '-c', 'echo hi'], metadata: sh },
      { tokens: ['ksh', '-i'], metadata: { ...sh, envSourceApplies: true } },
      { tokens: ['zsh', '-i'], metadata: noStartup },
      { tokens: ['busybox', 'sh', '-c', 'echo hi'], metadata: noStartup },
      { tokens: ['sh', '-i', '+i'], metadata: { ...sh, envSourceApplies: true } },
      { tokens: [], metadata: noStartup },
    ];
    for (const row of rows)
      expect(extractShellStartupLoaderMetadata(row.tokens), label(row.tokens)).toStrictEqual(
        row.metadata,
      );
  });

  test('the argv split names the command, the script and stdin mode', () => {
    const noCommand = {
      command: null,
      commandIndex: null,
      scriptIndex: null,
      readsStdinAsCommands: false,
    };
    const stdin = { ...noCommand, readsStdinAsCommands: true };
    const inline = (commandIndex: number, command: string) => ({
      ...noCommand,
      command,
      commandIndex,
    });
    const rows: readonly {
      readonly tokens: readonly string[];
      readonly parsed: ReturnType<typeof parseShellArgv>;
    }[] = [
      { tokens: ['bash', '-c', 'rm -rf /tmp/x'], parsed: inline(2, 'rm -rf /tmp/x') },
      { tokens: ['bash', '-c', '--', 'rm -rf /tmp/x'], parsed: inline(3, 'rm -rf /tmp/x') },
      { tokens: ['bash', '-lc', 'rm -rf /tmp/x'], parsed: inline(2, 'rm -rf /tmp/x') },
      { tokens: ['bash', '--', '-c', 'rm -rf /tmp/x'], parsed: { ...noCommand, scriptIndex: 2 } },
      { tokens: ['bash', '-nc', 'rm -rf /'], parsed: inline(2, 'rm -rf /') },
      { tokens: ['bash', '-s', 'arg'], parsed: stdin },
      { tokens: ['bash', '-', 'arg'], parsed: stdin },
      { tokens: ['bash', 'script.sh', '-c', 'x'], parsed: { ...noCommand, scriptIndex: 1 } },
      { tokens: ['bash'], parsed: stdin },
      { tokens: ['bash', '-c'], parsed: noCommand },
      { tokens: [], parsed: stdin },
      { tokens: ['bash', '--rcfile', 'evil.sh', '-c', 'x'], parsed: inline(4, 'x') },
      { tokens: ['bash', '--rcfile=inline.sh', '-c', 'x'], parsed: inline(3, 'x') },
      { tokens: ['ksh', '-o', 'notify', '-c', 'echo hi'], parsed: inline(4, 'echo hi') },
      { tokens: ['ksh', '-o-c', 'echo hi'], parsed: inline(2, 'echo hi') },
      { tokens: ['bash', '--rcfile'], parsed: stdin },
      { tokens: ['bash', '-O', '-c', 'echo ok'], parsed: { ...noCommand, scriptIndex: 3 } },
      { tokens: ['bash', '-O', 'extglob', '-lc', 'echo ok'], parsed: inline(4, 'echo ok') },
      { tokens: ['ksh', '-oc', 'echo ok'], parsed: inline(2, 'echo ok') },
      { tokens: ['sh', '+e', '-c', 'echo ok'], parsed: inline(3, 'echo ok') },
      { tokens: ['fish', '-c', 'echo ok'], parsed: inline(2, 'echo ok') },
      { tokens: ['busybox', 'sh', '-c', 'echo hi'], parsed: { ...noCommand, scriptIndex: 1 } },
    ];
    for (const row of rows)
      expect(parseShellArgv(row.tokens), label(row.tokens)).toStrictEqual(row.parsed);
  });
});
