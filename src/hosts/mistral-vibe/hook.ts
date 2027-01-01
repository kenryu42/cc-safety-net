import { getToolRoute } from '@/gate/intake';
import type { CommandToolKind } from '@/gate/invocation';
import { getToolCwdHookContext, runConfiguredHookAdapter } from '@/hosts/hook/common';
import type { PreToolUseHookInput } from '@/hosts/hook/pre-tool-use';

const COMMAND_TOOLS = new Map<string, CommandToolKind>([
  ['bash', 'auto'],
  ['process.start', 'auto'],
]);

export async function runMistralVibeHook(): Promise<void> {
  await runConfiguredHookAdapter<PreToolUseHookInput>({
    agent: 'mistral-vibe',
    createDenyOutput: (reason) => ({ decision: 'deny', reason }),
    isSupported: (input) => input.hook_event_name === 'pre_tool',
    getToolName: (input) =>
      typeof input.tool_name === 'string'
        ? input.tool_name.replace(/^file_system\./, '')
        : undefined,
    getToolInput: (input, toolName) => {
      const text = input.tool_input?.text;
      if (toolName === 'process.write' && typeof text === 'string' && text.trim())
        return { ok: true, input: { command: text }, route: { kind: 'command', shell: 'auto' } };
      return { ok: true, input: input.tool_input, route: getToolRoute(toolName, COMMAND_TOOLS) };
    },
    getContext: getToolCwdHookContext('cwd', COMMAND_TOOLS, {
      emptyMeansSessionCwd: true,
      nullMeansSessionCwd: false,
      allowOutsideSessionCwd: true,
    }),
    getSessionId: (input) => input.session_id,
  });
}
