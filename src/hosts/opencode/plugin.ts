import { join, resolve } from 'node:path';
import type { Plugin, PluginInput } from '@opencode-ai/plugin';
import {
  type CwdDenial,
  createCwdDenial,
  createFailedClosedDenial,
  createMalformedToolCallDenial,
  formatDenial,
  formatHookFailureNotice,
  type IntegrationDenial,
  projectGuardDenial,
} from '@/core/denial';
import { createProcessEnvironment, type Environment } from '@/core/environment';
import { blocksOnHookFailure, shouldRecordAllowedCommands } from '@/core/policy/env';
import { isDeclaredWithoutCwdArgument } from '@/core/policy/scope-policy';
import {
  getCommandFromToolInput,
  getNonCommandToolInputKind,
  ToolInputLimitError,
} from '@/core/tool-input';
import { isUsableDirectory } from '@/gate/intake';
import {
  type CommandToolKind,
  createToolInvocation,
  type ToolCallContext,
  type ToolRoute,
} from '@/gate/invocation';
import { type GuardDependencies, GuardEvaluationError } from '@/gate/pipeline';
import { writeIntegrationDenialAudit } from '@/hosts/audit';
import { loadBuiltinCommands } from '@/hosts/opencode/builtin-commands/commands';
import { evaluateRuntimeGuard, isAnalysisCrash } from '@/hosts/runtime';

type CCSafetyNetPluginInput = PluginInput & {
  homeDir?: string;
};

const POWERSHELL_EXECUTABLES = new Set(['powershell', 'pwsh']);

const OPENCODE_REFUSED_SHELLS = new Set(['fish', 'nu']);

export const OPENCODE_COMMAND_TOOL = 'bash';

export const OPENCODE_V2_COMMAND_TOOL = 'shell';

export function createCCSafetyNetPlugin(guardDependencies: Partial<GuardDependencies> = {}) {
  return (async ({ directory, homeDir }: CCSafetyNetPluginInput) => {
    const configCwd = resolve(directory);
    let currentConfig: Record<string, unknown> | undefined;

    return {
      config: async (opencodeConfig: Record<string, unknown>) => {
        currentConfig = opencodeConfig;
        const builtinCommands = loadBuiltinCommands();
        const existingCommands = (opencodeConfig.command as Record<string, unknown>) ?? {};

        opencodeConfig.command = {
          ...builtinCommands,
          ...existingCommands,
        };
      },

      'tool.execute.before': async (input, output) => {
        evaluateOpenCodeTool({
          configCwd,
          homeDir,
          tool: input.tool,
          sessionID: input.sessionID,
          read: () => ({
            toolInput: output.args,
            route: getOpenCodeToolRoute(
              input.tool,
              resolveOpenCodeShellRoute(currentConfig?.shell),
            ),
          }),
          guardDependencies,
        });
      },
    };
  }) satisfies Plugin;
}

type OpenCodeToolCall = {
  configCwd: string;
  homeDir?: string;
  expandHomeWorkdir?: boolean;
  tool: string;
  sessionID: string;
  read: () => { toolInput: unknown; route: ToolRoute };
  guardDependencies?: Partial<GuardDependencies>;
};

export function evaluateOpenCodeTool(call: OpenCodeToolCall): void {
  const environment =
    call.homeDir === undefined
      ? createProcessEnvironment()
      : { ...createProcessEnvironment(), home: call.homeDir };
  const failOpen = !blocksOnHookFailure(environment.env);
  const denial = findOpenCodeDenial(call, environment, failOpen);
  if (!denial) return;
  if (!failOpen || !denial.hookFailure) throwBlocked(denial);
  console.error(formatHookFailureNotice(denial.hookFailure));
}

function findOpenCodeDenial(
  {
    configCwd,
    expandHomeWorkdir = false,
    tool,
    sessionID,
    read,
    guardDependencies = {},
  }: OpenCodeToolCall,
  environment: Environment,
  failOpen: boolean,
): IntegrationDenial | undefined {
  const preflightDenial = (
    denial: IntegrationDenial,
    toolName?: string,
    cwd: string | null = configCwd,
  ) => {
    writeIntegrationDenialAudit(environment, denial, () => sessionID, {
      agent: 'opencode',
      toolName,
      cwd,
      decision: failOpen && denial.hookFailure ? 'allow' : 'deny',
    });
    return denial;
  };
  try {
    if (typeof tool !== 'string' || tool.trim() === '') {
      return preflightDenial(createMalformedToolCallDenial());
    }
    const toolCall = read();

    let command: string | undefined;
    try {
      command = getCommandFromToolInput(toolCall.toolInput);
    } catch (error) {
      if (!(error instanceof ToolInputLimitError)) throw error;
      return preflightDenial(createFailedClosedDenial({ toolName: tool }), tool);
    }
    if (!isUsableDirectory(configCwd)) {
      return preflightDenial(
        createCwdDenial(
          { directory: 'session', problem: 'unusable', cwd: configCwd },
          { command, toolName: tool },
        ),
        tool,
      );
    }
    const executionCwd = resolveOpenCodeExecutionCwd(
      configCwd,
      toolCall.toolInput,
      expandHomeWorkdir ? environment.home : undefined,
      () =>
        toolCall.route.kind === 'unknown' &&
        isDeclaredWithoutCwdArgument(environment, configCwd, tool),
    );
    if (executionCwd === null) {
      return preflightDenial(createMalformedToolCallDenial({ command, toolName: tool }), tool);
    }
    if (typeof executionCwd !== 'string') {
      return preflightDenial(
        createCwdDenial(executionCwd, { command, toolName: tool }),
        tool,
        executionCwd.cwd,
      );
    }
    const context: ToolCallContext = { configCwd, executionCwd };
    const evaluation = evaluateRuntimeGuard(
      environment,
      createToolInvocation(tool, toolCall.toolInput, toolCall.route, context, command ?? null),
      {
        guard: {
          auditAllowed: shouldRecordAllowedCommands(environment.env),
          dependencies: guardDependencies,
        },
        audit: { agent: 'opencode', getSessionId: () => sessionID, failOpen },
      },
    );
    return projectGuardDenial(evaluation, { includeEvidence: true });
  } catch (error) {
    if (error instanceof GuardEvaluationError) {
      if (failOpen && isAnalysisCrash(error)) {
        return createFailedClosedDenial({ hookFailure: 'an unexpected error' });
      }
      if (
        error.stage === 'policy-protection' ||
        error.stage === 'config-load' ||
        error.stage === 'secret-protection'
      ) {
        throw error.cause;
      }
      return projectGuardDenial(error.evaluation, { includeEvidence: true });
    }
    const denial = preflightDenial(
      createFailedClosedDenial({ hookFailure: 'an unexpected error' }),
      tool,
    );
    console.error('CC Safety Net error:', error);
    if (!failOpen) throw error;
    return denial;
  }
}

export function resolveOpenCodeShellRoute(
  configuredShell: unknown,
  platform = process.platform,
  environmentShell = process.env.SHELL,
): CommandToolKind {
  const candidate = typeof configuredShell === 'string' ? configuredShell : environmentShell;
  const executable = candidate
    ?.trim()
    .split(/[\\/]/)
    .at(-1)
    ?.toLowerCase()
    .replace(/\.exe$/, '');
  const hostFallsBackToPowerShell =
    typeof configuredShell !== 'string' &&
    platform === 'win32' &&
    (!executable || OPENCODE_REFUSED_SHELLS.has(executable));
  if (hostFallsBackToPowerShell) return 'powershell';
  if (!executable) return 'auto';
  if (POWERSHELL_EXECUTABLES.has(executable)) return 'powershell';
  return executable === 'cmd' ? 'auto' : 'posix';
}

function getOpenCodeToolRoute(toolName: string, shell: CommandToolKind): ToolRoute {
  if (toolName === OPENCODE_COMMAND_TOOL) return { kind: 'command', shell };
  return { kind: getNonCommandToolInputKind(toolName) };
}

function resolveOpenCodeExecutionCwd(
  configCwd: string,
  toolInput: unknown,
  workdirHome: string | undefined,
  ignoresWorkdir: () => boolean,
): string | CwdDenial | null {
  if (!toolInput || typeof toolInput !== 'object' || Array.isArray(toolInput)) return configCwd;
  if (!Object.hasOwn(toolInput, 'workdir') || ignoresWorkdir()) return configCwd;

  const workdir = (toolInput as Record<string, unknown>).workdir;
  if (typeof workdir !== 'string' || workdir.trim() === '') return null;
  const normalizedWorkdir =
    process.platform === 'win32' ? normalizeOpenCodeWindowsWorkdir(workdir) : workdir;
  const isHomeRelative =
    normalizedWorkdir.startsWith('~/') ||
    (process.platform === 'win32' && normalizedWorkdir.startsWith('~\\'));
  const hostWorkdir =
    workdirHome === undefined
      ? normalizedWorkdir
      : normalizedWorkdir === '~'
        ? workdirHome
        : isHomeRelative
          ? join(workdirHome, normalizedWorkdir.slice(2))
          : normalizedWorkdir;

  const executionCwd = resolve(configCwd, hostWorkdir);
  return isUsableDirectory(executionCwd)
    ? executionCwd
    : { directory: 'requested', problem: 'unusable', cwd: workdir };
}

/** @internal */
export function normalizeOpenCodeWindowsWorkdir(workdir: string): string {
  const normalized = workdir
    .replace(/^\/([a-zA-Z]):(?:[\\/]|$)/, (_, drive: string) => `${drive.toUpperCase()}:/`)
    .replace(/^\/([a-zA-Z])(?:[\\/]|$)/, (_, drive: string) => `${drive.toUpperCase()}:/`)
    .replace(/^\/cygdrive\/([a-zA-Z])(?:[\\/]|$)/, (_, drive: string) => `${drive.toUpperCase()}:/`)
    .replace(/^\/mnt\/([a-zA-Z])(?:[\\/]|$)/, (_, drive: string) => `${drive.toUpperCase()}:/`);

  return normalized;
}

function throwBlocked(denial: IntegrationDenial): never {
  throw new Error(formatDenial(denial));
}
