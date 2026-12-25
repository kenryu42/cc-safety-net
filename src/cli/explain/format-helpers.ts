import { colorizeToken } from '@/cli/utils/colors';
import { ENV_FLAGS } from '@/core/policy/env';
import type { TraceStep } from '@/gate/trace';

type BoxChars = ReturnType<typeof getBoxChars>;

export function getBoxChars(asciiOnly: boolean) {
  return {
    dh: asciiOnly ? '=' : '═',
    dv: asciiOnly ? '|' : '║',
    dtl: asciiOnly ? '+' : '╔',
    dtr: asciiOnly ? '+' : '╗',
    dbl: asciiOnly ? '+' : '╚',
    dbr: asciiOnly ? '+' : '╝',
    h: asciiOnly ? '-' : '─',
    v: asciiOnly ? '|' : '│',
    tl: asciiOnly ? '+' : '┌',
    tr: asciiOnly ? '+' : '┐',
    bl: asciiOnly ? '+' : '└',
    br: asciiOnly ? '+' : '┘',
    sh: asciiOnly ? '=' : '━',
  };
}

export function formatHeader(box: BoxChars, width: number): string[] {
  const title = '  Command Analysis';
  const padding = width - title.length;
  return [
    `${box.dtl}${box.dh.repeat(width)}${box.dtr}`,
    `${box.dv}${title}${' '.repeat(padding)}${box.dv}`,
    `${box.dbl}${box.dh.repeat(width)}${box.dbr}`,
  ];
}

export function formatColoredTokenArray(tokens: readonly string[], seed = 0): string {
  const coloredTokens = tokens.map((token, index) => colorizeToken(token, index, seed));
  return `[${coloredTokens.join(',')}]`;
}

export function wrapReason(reason: string, indent: string, maxWidth = 70): string[] {
  const words = reason.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (current && current.length + word.length + 1 > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) lines.push(current);

  return lines.map((line, i) => (i === 0 ? line : `${indent}${line}`));
}

export interface FormattedStep {
  lines: string[];
  incrementStep: boolean;
}

export function formatStepStyleD(
  step: TraceStep,
  stepNum: number,
  box: BoxChars,
): FormattedStep | null {
  const numbered = (title: string, ...details: string[]) => ({
    lines: ['', `STEP ${stepNum} ${box.h} ${title}`, ...details],
    incrementStep: true,
  });

  switch (step.type) {
    case 'parse':
    case 'tmpdir-check':
    case 'cwd-change':
    case 'segment-skipped':
      return null;
    case 'env-strip':
      return numbered(
        'Strip environment variables',
        `  Removed: ${step.envVars.map((key) => `${key}=<redacted>`).join(', ')}`,
        `  Tokens:  ${JSON.stringify(step.output)}`,
      );
    case 'leading-tokens-stripped':
      return numbered(
        'Strip wrappers',
        `  Removed: ${step.removed.join(', ')}`,
        `  Tokens:  ${JSON.stringify(step.output)}`,
      );
    case 'shell-wrapper':
      return numbered(
        'Detect shell wrapper',
        `  Wrapper: ${step.wrapper} -c`,
        `  Inner:   ${step.innerCommand}`,
      );
    case 'interpreter':
      return numbered(
        'Detect interpreter',
        `  Interpreter: ${step.interpreter}`,
        `  Code:        ${step.codeArg}`,
        ...(step.paranoidBlocked ? ['  Result:      ✗ BLOCKED (paranoid mode)'] : []),
      );
    case 'busybox':
      return numbered('Busybox wrapper', `  Subcommand: ${step.subcommand}`);
    case 'transparent-wrapper':
      return numbered(
        'Transparent wrapper',
        `  Wrapper: ${step.wrapper}`,
        `  Tokens:  ${JSON.stringify(step.output)}`,
      );
    case 'recurse':
      return { lines: [], incrementStep: false };
    case 'script-file':
      return numbered('Read script file', `  Path: ${step.path}`, `  Size: ${step.bytes} bytes`);
    case 'rule-check':
      return numbered(
        'Match rules',
        `  Rule:   ${step.rule}()`,
        `  Result: ${step.matched ? 'MATCHED' : 'No match'}`,
      );
    case 'worktree-relaxation':
      return numbered(
        'Worktree relaxation',
        `  Mode:   ${ENV_FLAGS.worktree.name}`,
        `  Git cwd: ${step.gitCwd}`,
        '  Result: Allowed local discard in linked worktree',
      );
    case 'temp-root-relaxation':
      return numbered(
        'Temp-root relaxation',
        `  Git cwd: ${step.gitCwd}`,
        '  Result: Allowed git discard in a temp-root repository',
      );
    case 'fallback-scan':
      return step.embeddedCommandFound
        ? numbered('Fallback scan', `  Found: ${step.embeddedCommandFound}`)
        : null;
    case 'custom-rules-check':
      return step.rulesChecked
        ? numbered('Custom rules', `  Result: ${step.matched ? 'MATCHED' : 'No match'}`)
        : null;
    case 'dangerous-text':
      return step.matched
        ? numbered('Dangerous text check', `  Token:  ${step.token}`, '  Result: MATCHED')
        : null;
    case 'strict-unparseable':
      return numbered(
        'Strict mode check',
        `  Command: ${step.rawCommand}`,
        '  Result:  ✗ UNPARSEABLE',
      );
    case 'error':
      return { lines: ['', `ERROR: ${step.message}`], incrementStep: false };
    default:
      return step satisfies never;
  }
}
