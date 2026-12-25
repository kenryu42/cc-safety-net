import { afterEach, beforeEach, expect, test } from 'bun:test';
import { createCwdDenial, createFailedClosedDenial, formatDenial } from '@/core/denial';
import { createOpenClawBeforeToolCallHandler as portedHandler } from '@/hosts/openclaw/plugin';
import { createHookFixture, type HookFixture } from '../../helpers/hook-hosts';
import {
  captureInProcessCall,
  describeHostCalls,
  type HostCallRow,
  hostOutcome,
  expectUnexpectedErrorAnswered,
} from '../../helpers/in-process';

const AGENT = 'agent-1';
const SESSION = 'openclaw-1';
const WORKSPACE_FAILURE = 'injected workspace failure';
const ANALYZER_FAILURE = 'injected analyzer failure';
const CONTEXT_FAILURE = 'injected context failure';
const MALFORMED_RULE = 'Rule: tool-call.malformed';
const FAILED_CLOSED_RULE = 'Rule: analysis.failed-closed';
const cwdReason = (directory: 'session' | 'requested', problem: 'unusable' | 'outside-workspace') =>
  createCwdDenial({ directory, problem, cwd: '' }).reason;

type Ctx = {
  toolName: string;
  agentId?: string;
  sessionId?: string;
  abortSignal?: AbortSignal;
};

type Row = HostCallRow & {
  event: (fixture: HookFixture) => unknown;
  ctx?: (fixture: HookFixture) => Ctx;
  workspace?: 'throws' | 'missing';
  breaks?: boolean;
};

const failingAnalyzer = (): never => {
  throw new Error(ANALYZER_FAILURE);
};

const exec = (params: unknown) => ({ toolName: 'exec', params });

function createFakeApi(fixture: HookFixture, workspace: Row['workspace']) {
  const workspaceByAgent: Record<string, string> = {
    [AGENT]: workspace === 'missing' ? fixture.missing : fixture.project,
  };
  return {
    api: {
      config: {},
      runtime: {
        agent: {
          resolveAgentWorkspaceDir: (_config: unknown, agentId: string) => {
            if (workspace === 'throws') throw new Error(WORKSPACE_FAILURE);
            return workspaceByAgent[agentId];
          },
        },
      },
      on: () => {},
    },
  };
}

const ROWS: readonly Row[] = [
  {
    name: 'a destructive command',
    event: () => exec({ command: 'git push --force origin main' }),
    contains: 'BLOCKED by CC Safety Net',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a safe command recorded as an allow',
    event: () => exec({ command: 'git status' }),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a safe command under the blocked-only audit scope',
    event: () => exec({ command: 'git status' }),
    env: { CC_SAFETY_NET_AUDIT_SCOPE: 'blocked' },
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'the gateway exec host',
    event: () => exec({ command: 'git status', host: 'gateway' }),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'the auto exec host',
    event: () => exec({ command: 'git status', host: 'auto' }),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'the sandbox exec host',
    blocksInBothModes: true,
    event: () => exec({ command: 'git status', host: 'sandbox' }),
    contains: 'Command: git status',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'the node exec host',
    event: () => exec({ command: 'git status', host: 'node' }),
    contains: 'Command: git status',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workdir inside the workspace',
    event: () => exec({ command: 'git status', workdir: 'sub' }),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a workdir outside the workspace',
    blocksInBothModes: true,
    event: (fixture) => exec({ command: 'git status', workdir: fixture.outside }),
    contains: cwdReason('requested', 'outside-workspace'),
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workdir that does not exist',
    event: () => exec({ command: 'git status', workdir: 'missing' }),
    contains: cwdReason('requested', 'unusable'),
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a blank workdir',
    event: () => exec({ command: 'git status', workdir: '' }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workdir key holding undefined',
    event: () => exec({ command: 'git status', workdir: undefined }),
    ...hostOutcome.allowedAndLogged,
  },
  {
    name: 'a tagged exec tool',
    event: () => ({ toolName: 'exec', toolKind: 'code', params: { command: 'rm -rf /' } }),
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'a tool other than exec',
    event: () => ({ toolName: 'read', params: { path: 'README.md' } }),
    ...hostOutcome.allowedWithoutLog,
  },
  {
    name: 'an event that is null',
    failsOpen: true,
    event: () => null,
    contains: FAILED_CLOSED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an event without a tool name',
    event: () => ({ toolName: '', params: { command: 'git status' } }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'params that are an array',
    event: () => ({ toolName: 'exec', params: ['git status'] }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a blank command',
    blocksInBothModes: true,
    event: () => exec({ command: '   ' }),
    contains: MALFORMED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a context without an agent id',
    failsOpen: true,
    event: () => exec({ command: 'git status' }),
    ctx: () => ({ toolName: 'exec', sessionId: SESSION }),
    contains: FAILED_CLOSED_RULE,
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workspace lookup that throws',
    failsOpen: true,
    event: () => exec({ command: 'git status' }),
    workspace: 'throws',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a workspace that does not exist',
    failsOpen: true,
    event: () => exec({ command: 'git status' }),
    workspace: 'missing',
    contains: cwdReason('session', 'unusable'),
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'a tool call that was already cancelled',
    blocksInBothModes: true,
    event: () => exec({ command: 'rm -rf /' }),
    ctx: () => ({
      toolName: 'exec',
      agentId: AGENT,
      sessionId: SESSION,
      abortSignal: AbortSignal.abort(),
    }),
    ...hostOutcome.blockedWithoutLog,
  },
  {
    name: 'an analyzer that fails',
    failsOpen: true,
    event: () => exec({ command: 'echo analyzed' }),
    breaks: true,
    contains: 'Command: echo analyzed',
    ...hostOutcome.blockedAndLogged,
  },
  {
    name: 'an analyzer that fails with debug output on',
    failsOpen: true,
    event: () => exec({ command: 'echo analyzed' }),
    breaks: true,
    env: { CC_SAFETY_NET_DEBUG: '1' },
    ...hostOutcome.blockedAndLogged,
  },
];

let fixture: HookFixture;

beforeEach(() => {
  fixture = createHookFixture('next-openclaw-');
});

afterEach(() => {
  fixture.remove();
});

function defaultCtx(): Ctx {
  return { toolName: 'exec', agentId: AGENT, sessionId: SESSION };
}

function runSide(row: Row) {
  const handler = portedHandler(createFakeApi(fixture, row.workspace).api, {
    guardDependencies: row.breaks ? { analyzeCommand: failingAnalyzer } : undefined,
  });
  return captureInProcessCall(fixture, row.env ?? {}, () =>
    handler(row.event(fixture), (row.ctx ?? defaultCtx)(fixture)),
  );
}

describeHostCalls('one OpenClaw tool call through both handlers', ROWS, runSide, (row, agreed) => {
  expect(agreed.entries).toHaveLength(row.lines);
  expect(agreed.returned?.blockReason ?? '').toContain(row.contains ?? '');
  expect(agreed.returned === undefined).toBe(!row.blocked);
  if (row.env?.CC_SAFETY_NET_DEBUG === '1') {
    expect(agreed.stderr[0]).toBe(
      `CC Safety Net debug: openclaw before_tool_call analysis failed: ${ANALYZER_FAILURE}`,
    );
  }
  if (row.name === 'a safe command recorded as an allow') {
    expect(agreed.entries[0]?.entry).toMatchObject({
      decision: 'allow',
      agent: 'openclaw',
      command: 'git status',
    });
  }
});

test('a host context that throws is answered in OpenClaw form instead of escaping the handler', async () => {
  const hostile = {
    toolName: 'exec',
    agentId: AGENT,
    sessionId: SESSION,
    get abortSignal(): undefined {
      throw new Error(CONTEXT_FAILURE);
    },
  };
  await expectUnexpectedErrorAnswered(
    (env) =>
      captureInProcessCall(fixture, env, () =>
        portedHandler(createFakeApi(fixture, undefined).api)(
          exec({ command: 'git status' }),
          hostile,
        ),
      ),
    {
      allow: undefined,
      denial: { block: true, blockReason: formatDenial(createFailedClosedDenial()) },
      failure: CONTEXT_FAILURE,
      audited: true,
    },
  );
});
