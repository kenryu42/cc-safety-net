import { ENV_FLAGS } from '@/core/policy/env';
import { type Command, commands, findCommand } from './commands';

declare const __PKG_VERSION__: string | undefined;

const version = typeof __PKG_VERSION__ !== 'undefined' ? __PKG_VERSION__ : 'dev';

const INDENT = '  ';
const PROGRAM_NAME = 'cc-safety-net';

function formatRows(rows: [string, string][]): string[] {
  const width = Math.max(...rows.map(([label]) => label.length)) + 2;
  return rows.map(([label, description]) => `${INDENT}${label.padEnd(width)}${description}`);
}

function formatEnvironmentVariable(name: string, description: string): string {
  return `${INDENT}${name.padEnd(Math.max(40, name.length + 2))}${description}`;
}

export function printCommandHelp(command: Command, write: (text: string) => void = console.log) {
  const lines = [
    `${PROGRAM_NAME} ${command.name}`,
    '',
    `${INDENT}${command.description}`,
    '',
    'USAGE:',
    `${INDENT}${PROGRAM_NAME} ${command.usage}`,
    '',
  ];
  if (command.subcommands?.length) {
    lines.push(
      'SUBCOMMANDS:',
      ...formatRows(command.subcommands.map((sub) => [sub.usage, sub.description])),
      '',
    );
  }
  if (command.options.length) {
    lines.push(
      'OPTIONS:',
      ...formatRows(
        command.options.map((opt) => [
          opt.argument ? `${opt.flags} ${opt.argument}` : opt.flags,
          opt.default ? `${opt.description} (default: ${opt.default})` : opt.description,
        ]),
      ),
      '',
    );
  }
  if (command.examples?.length) {
    lines.push('EXAMPLES:', ...command.examples.map((example) => `${INDENT}${example}`));
  }
  write(lines.join('\n'));
}

export function printHelp(): void {
  const lines = [
    `${PROGRAM_NAME} v${version}`,
    '',
    'Blocks destructive commands and secret access.',
    '',
    'COMMANDS:',
    ...formatRows(commands.map((cmd) => [`${PROGRAM_NAME} ${cmd.usage}`, cmd.description])),
    '',
    'GLOBAL OPTIONS:',
    `${INDENT}-h, --help       Show help (use with command for command-specific help)`,
    `${INDENT}-V, --version    Show version`,
    '',

    'HELP:',
    `${INDENT}${PROGRAM_NAME} help <command>     Show help for a specific command`,
    `${INDENT}${PROGRAM_NAME} <command> --help   Show help for a specific command`,
    '',

    'ENVIRONMENT VARIABLES:',
    formatEnvironmentVariable(
      `${ENV_FLAGS.level.name}=standard|strict|paranoid`,
      'Set session safety level',
    ),
    formatEnvironmentVariable(
      `${ENV_FLAGS.worktree.name}=1`,
      'Allow local git discards in linked worktrees',
    ),
    formatEnvironmentVariable(`${ENV_FLAGS.debug.name}=1`, 'Print diagnostic messages to stderr'),
    formatEnvironmentVariable(
      `${ENV_FLAGS.auditScope.name}=all|blocked`,
      'Record all command decisions, or denials only',
    ),
    formatEnvironmentVariable(
      `${ENV_FLAGS.projectTightenOnly.name}=1`,
      'Ignore project policy settings that weaken the user policy',
    ),
    formatEnvironmentVariable(
      `${ENV_FLAGS.blockOnHookFailure.name}=1`,
      'Block a tool call when CC Safety Net fails before reaching a verdict',
    ),
    formatEnvironmentVariable('CC_SAFETY_NET_HOME', 'Override rule config home directory'),
    '',
    'LEGACY ENVIRONMENT VARIABLES (STILL SUPPORTED):',
    formatEnvironmentVariable(
      `${ENV_FLAGS.strict.name}=1`,
      'Force safety.overrides.fail_closed on',
    ),
    formatEnvironmentVariable(
      `${ENV_FLAGS.paranoid.name}=1`,
      'Force paranoid_rm and paranoid_interpreters on',
    ),
    formatEnvironmentVariable(
      `${ENV_FLAGS.paranoidRm.name}=1`,
      'Force safety.overrides.paranoid_rm on',
    ),
    formatEnvironmentVariable(
      `${ENV_FLAGS.paranoidInterpreters.name}=1`,
      'Force safety.overrides.paranoid_interpreters on',
    ),
    '',
    'Documentation:        https://ccsafetynet.com/docs',
  ];
  console.log(lines.join('\n'));
}

export function printVersion(): void {
  console.log(version);
}

export function showCommandHelp(
  commandName: string,
  write: (text: string) => void = console.log,
): boolean {
  const command = findCommand(commandName);
  if (!command || command.name.toLowerCase() !== commandName.toLowerCase()) return false;
  printCommandHelp(command, write);
  return true;
}
