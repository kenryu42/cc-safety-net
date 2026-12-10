import { afterAll, describe, expect, test } from 'bun:test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, sep } from 'node:path';
import type { BlockIntent } from '@/core/decision';
import { createTestEnvironment, processPathResolver } from '@/core/environment';
import { getCCSafetyNetEnvModes } from '@/core/policy/env';
import { getUserPolicyPath } from '@/core/policy/paths';
import { getCommandFromToolInput } from '@/core/tool-input';
import { createToolInvocation, type ToolInvocation, type ToolRoute } from '@/gate/invocation';
import { evaluateGuard, type GuardDependencies, type GuardEvaluation } from '@/gate/pipeline';
import { writeTree } from '../helpers/fixture-tree';
import { policySnapshot } from '../helpers/policy';
import {
  type BehavioralContractCase,
  behavioralContractCases,
  SCRIPT_FIXTURES,
} from './behavioral-contract-cases';
import { type PipelineContractCase, pipelineContractCases } from './pipeline-contract-cases';

const fixtureRoot = mkdtempSync(join(tmpdir(), 'next-gate-contract-'));
const workspace = join(fixtureRoot, 'workspace');
const repository = join(fixtureRoot, 'repo');
const tempRepos = [join(fixtureRoot, 'temp-a'), join(fixtureRoot, 'temp-b')] as const;
writeTree(fixtureRoot, {
  'workspace/src/app.ts': '',
  repo: null,
  'temp-a': null,
  'temp-b': null,
});
writeTree(workspace, SCRIPT_FIXTURES);
for (const path of [repository, ...tempRepos]) {
  execFileSync('git', ['init', '--quiet', path]);
}

afterAll(() => {
  rmSync(fixtureRoot, { recursive: true, force: true });
});

const AMBIENT_NAMES = new Set([
  'CC_SAFETY_NET_LEVEL',
  'CC_SAFETY_NET_PARANOID',
  'CC_SAFETY_NET_PARANOID_INTERPRETERS',
  'CC_SAFETY_NET_PARANOID_RM',
  'CC_SAFETY_NET_STRICT',
  'CC_SAFETY_NET_WORKTREE',
  'GIT_SSH',
  'GIT_SSH_COMMAND',
  'GIT_SSH_VARIANT',
  'PARALLEL',
  'SAFETY_NET_PARANOID',
  'SAFETY_NET_PARANOID_INTERPRETERS',
  'SAFETY_NET_PARANOID_RM',
  'SAFETY_NET_STRICT',
  'SAFETY_NET_WORKTREE',
]);

const environment = createTestEnvironment({
  env: new Map(
    Object.entries(process.env).flatMap(([name, value]) =>
      value === undefined || AMBIENT_NAMES.has(name) ? [] : [[name, value] as const],
    ),
  ),
  home: homedir(),
  tmpdir: tmpdir(),
  darwinUserTempDir: () => `${tmpdir()}/`,
  paths: processPathResolver,
});

function invocationFor(
  toolName: string,
  input: unknown,
  route: ToolRoute,
  cwd: string,
  command = route.kind === 'command' ? (getCommandFromToolInput(input) ?? null) : null,
): ToolInvocation {
  return createToolInvocation(
    toolName,
    input,
    route,
    { configCwd: cwd, executionCwd: cwd },
    command,
  );
}

function evaluate(
  invocation: ToolInvocation,
  snapshot: ReturnType<typeof policySnapshot>,
  overrides: Partial<GuardDependencies> = {},
): GuardEvaluation {
  return evaluateGuard(invocation, {
    environment,
    dependencies: { loadPolicySnapshot: () => snapshot, ...overrides },
  });
}

function expectContract(
  evaluation: GuardEvaluation,
  expected: BehavioralContractCase['expected'] | PipelineContractCase['expected'],
): void {
  if (expected.kind === 'allow') {
    expect(evaluation.decision).toEqual({ kind: 'allow' });
    return;
  }
  if ('stage' in expected) expect(evaluation.stage).toBe(expected.stage);
  const decision = evaluation.decision;
  expect(decision.kind).toBe('deny');
  if (decision.kind !== 'deny') return;
  expect<{ ruleId: string; intent: BlockIntent | undefined }>({
    ruleId: decision.ruleId,
    intent: decision.intent,
  }).toStrictEqual({ ruleId: expected.ruleId, intent: expected.intent });
  expect(decision.reason).toContain(expected.reasonIncludes);
  const segment = 'segment' in expected ? expected.segment : undefined;
  if (segment === undefined) return;
  expect(decision.evidence?.segment).toBe(segment);
}

describe('behavioral contract through the ported gate', () => {
  for (const contractCase of behavioralContractCases({
    cwd: workspace,
    home: homedir(),
    tempRepos,
  })) {
    test(contractCase.name, () => {
      const options = contractCase.options;
      expectContract(
        evaluate(
          invocationFor(
            'Bash',
            { command: contractCase.command },
            { kind: 'command', shell: options.shell ?? 'posix' },
            options.cwd ?? workspace,
          ),
          options.policySnapshot,
          {
            getModes: (policy, env) => {
              const modes = getCCSafetyNetEnvModes(policy, env);
              const strict = options.strict ?? false;
              const paranoidRm = options.paranoidRm ?? false;
              const paranoidInterpreters = options.paranoidInterpreters ?? false;
              return {
                ...modes,
                strict,
                paranoidRm,
                paranoidInterpreters,
                worktreeMode: options.worktreeMode ?? false,
                capabilities: {
                  fail_closed: { ...modes.capabilities.fail_closed, enabled: strict },
                  paranoid_rm: { ...modes.capabilities.paranoid_rm, enabled: paranoidRm },
                  paranoid_interpreters: {
                    ...modes.capabilities.paranoid_interpreters,
                    enabled: paranoidInterpreters,
                  },
                },
              };
            },
            resolveGitMetadata: () => null,
          },
        ),
        contractCase.expected,
      );
    });
  }
});

describe('pipeline-only contract through the ported gate', () => {
  const shellPath = (path: string) => path.split(sep).join('/');
  const userPolicyPath = shellPath(getUserPolicyPath(environment));
  for (const contractCase of pipelineContractCases({
    workspace,
    repo: repository,
    home: homedir(),
    userPolicyPath,
    userPolicyDir: dirname(userPolicyPath),
  })) {
    const levels =
      contractCase.route.kind === 'command'
        ? ([contractCase.level ?? 'standard'] as const)
        : (['standard', 'strict'] as const);
    for (const level of levels) {
      test(`${contractCase.name} (${level})`, () => {
        expectContract(
          evaluate(
            invocationFor(
              contractCase.toolName,
              contractCase.input,
              contractCase.route,
              contractCase.cwd === 'repo' ? repository : workspace,
              contractCase.invocationCommand,
            ),
            policySnapshot({ safety: { level } }),
          ),
          contractCase.expected,
        );
      });
    }
  }
});

describe('PowerShell member access on the auto route on Windows', () => {
  const evaluateCommand = (
    shell: 'auto' | 'posix',
    command: string,
    level: 'standard' | 'strict' = 'standard',
  ) =>
    evaluate(
      invocationFor('Bash', { command }, { kind: 'command', shell }, workspace),
      policySnapshot({ safety: { level } }),
    );
  const keyDenial = (evaluation: GuardEvaluation) =>
    evaluation.decision.kind === 'deny' ? evaluation.decision.ruleId : 'allow';

  test
    .skipIf(process.platform !== 'win32')
    .each([
      '$records | ForEach-Object { $_.key }',
      '@{a=1}.GetEnumerator() | ForEach-Object { $o | Add-Member $_.Key $_.Value -Force }',
      'Join-Path $root $entry.Key',
      'Join-Path $root ${entry}.Key',
      'foreach ($entry in $map.GetEnumerator()) { Join-Path $root $entry.Key }',
    ])('allows %s at standard', (command) => {
    expect(evaluateCommand('auto', command).decision).toEqual({ kind: 'allow' });
  });

  test
    .skipIf(process.platform !== 'win32')
    .each([
      'Get-Content "$dir.key"',
      'Get-Content ./certs/$name.key',
      'Get-Content server.key',
      'Get-Content $HOME.key',
      "bash -c 'cat $domain.key'",
      'bash <<EOF\ncat $domain.key\nEOF',
    ])('still denies %s at standard', (command) => {
    expect(keyDenial(evaluateCommand('auto', command))).toBe('secret.ext-pattern.key');
  });

  test.skipIf(process.platform !== 'win32')(
    'still denies a member-shaped key file at strict',
    () => {
      expect(keyDenial(evaluateCommand('auto', 'Join-Path $root $entry.Key', 'strict'))).toBe(
        'secret.ext-pattern.key',
      );
    },
  );

  test.skipIf(process.platform !== 'win32')(
    'still denies a variable-named key file on the explicit posix route',
    () => {
      expect(keyDenial(evaluateCommand('posix', 'cat $domain.key'))).toBe('secret.ext-pattern.key');
    },
  );
});
