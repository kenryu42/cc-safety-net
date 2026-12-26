import { getToolRoute } from '@/gate/intake';
import type { CommandToolKind } from '@/gate/invocation';
import { getToolCwdHookContext } from '@/hosts/hook/common';
import { runPreToolUseHook } from '@/hosts/hook/pre-tool-use';

const QWEN_CODE_COMMAND_TOOLS = new Map<string, CommandToolKind>([
  ['run_shell_command', 'auto'],
  ['monitor', 'auto'],
]);

export async function runQwenCodeHook(): Promise<void> {
  await runPreToolUseHook({
    agent: 'qwen-code',
    getToolRoute: (toolName) => getToolRoute(toolName, QWEN_CODE_COMMAND_TOOLS),
    getContext: getToolCwdHookContext('directory', QWEN_CODE_COMMAND_TOOLS, {
      emptyMeansSessionCwd: false,
      nullMeansSessionCwd: false,
      allowOutsideSessionCwd: true,
    }),
  });
}
