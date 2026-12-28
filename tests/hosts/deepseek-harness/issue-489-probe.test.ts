import { describe, expect, test } from 'bun:test';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { createProcessEnvironment } from '@/core/environment';
import { createToolInvocation } from '@/gate/invocation';
import { evaluateGuard } from '@/gate/pipeline';
import { createDeepSeekHarnessGuardHandler } from '@/hosts/deepseek-harness/guard';

const HOST_CWD = '/home/nobody/proj';

const guardVerdict = (headerCwd: string, command: string) => {
  const denial = createDeepSeekHarnessGuardHandler()(
    {
      name: 'bash',
      arguments: { command },
      agent: { session: { header: { id: 'probe-489', cwd: headerCwd } } },
    },
    process.cwd(),
  );
  return denial === undefined ? 'allow' : (/Rule: (\S+)/.exec(denial)?.[1] ?? denial.slice(0, 120));
};

const lexicalEnvironment = {
  ...createProcessEnvironment(),
  paths: {
    realpath: (path: string) => resolve(path),
    entryKind: () => 'present' as const,
    isDirectory: () => true,
  },
  gitMetadata: () => null,
  worktreeFacts: () => null,
  isGitDirectory: () => false,
  gitDirectoryRedirects: () => false,
  readShellScriptFile: () => null,
};

const lexicalVerdict = (command: string) =>
  evaluateGuard(
    createToolInvocation(
      'bash',
      { command },
      { kind: 'command', shell: 'posix' },
      { configCwd: HOST_CWD, executionCwd: HOST_CWD },
      command,
    ),
    { environment: lexicalEnvironment },
  ).decision.kind;

describe('issue 489 windows probe', () => {
  test.skipIf(process.platform !== 'win32')('placeholder and UNC workspaces', () => {
    const placeholder = join(homedir(), '.ccsn-probe-489', 'proj');
    mkdirSync(placeholder, { recursive: true });
    const unc = placeholder.replace(/^([A-Za-z]):/, String.raw`\\localhost\$1$`);
    const commands = [
      'cd /home/nobody/proj && rm -rf app/build/ccsn-test-dir',
      'rm -rf /home/nobody/proj/app/build/ccsn-test-dir',
      'rm -rf app/build/ccsn-test-dir',
    ];
    const observed = {
      placeholder: commands.map((command) => guardVerdict(placeholder, command)),
      unc: commands.map((command) => guardVerdict(unc, command)),
      lexical: [
        ...commands,
        'cd app && rm -rf build',
        'rm -rf /home/nobody/other',
        'cd /home/nobody && rm -rf other',
        'cd .. && rm -rf other',
        'rm -rf /home/nobody/proj',
        'rm -rf .',
        'rm -rf /',
        'rm -rf ~',
        'rm -rf /tmp/x',
        'git reset --hard',
      ].map(lexicalVerdict),
    };
    console.log(`PROBE489 ${JSON.stringify({ uncPath: unc, ...observed })}`);
    expect(observed).toEqual({
      placeholder: ['allow', 'allow', 'allow'],
      unc: ['allow', 'allow', 'allow'],
      lexical: [
        'allow',
        'allow',
        'allow',
        'allow',
        'deny',
        'deny',
        'deny',
        'deny',
        'deny',
        'deny',
        'deny',
        'allow',
        'deny',
      ],
    });
  });
});
