#!/usr/bin/env bun

import { readFileSync } from 'node:fs';

function run(command: string[]) {
  const result = Bun.spawnSync(command, { stdout: 'pipe', stderr: 'pipe' });
  if (result.exitCode === 0) return;
  throw new Error(
    `${command.join(' ')} failed\n${result.stdout.toString()}${result.stderr.toString()}`,
  );
}

export function verifyRepositoryPlugin(): void {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  const plugin = JSON.parse(readFileSync('.claude-plugin/plugin.json', 'utf8')) as {
    version: string;
    hooks?: string;
  };
  const codexPlugin = JSON.parse(readFileSync('.codex-plugin/plugin.json', 'utf8')) as {
    version: string;
    hooks: string;
    interface: { logo: string; websiteURL: string };
  };
  const cursorPlugin = JSON.parse(readFileSync('.cursor-plugin/plugin.json', 'utf8')) as {
    version: string;
    hooks: string;
  };
  if (
    pkg.version !== plugin.version ||
    pkg.version !== codexPlugin.version ||
    pkg.version !== cursorPlugin.version
  ) {
    throw new Error('Package and plugin versions disagree');
  }
  if (plugin.hooks !== './hooks/claude-code.json') {
    throw new Error('Claude plugin hook path drifted');
  }
  if (codexPlugin.hooks !== './hooks/codex.json') {
    throw new Error('Codex plugin hook path drifted');
  }
  if (cursorPlugin.hooks !== './hooks/cursor.json') {
    throw new Error('Cursor plugin hook path drifted');
  }
  if (codexPlugin.interface.websiteURL !== 'https://ccsafetynet.com') {
    throw new Error('Codex plugin website drifted');
  }
  const claudeHook = {
    hooks: [
      {
        type: 'command',
        command: 'node "${CLAUDE_PLUGIN_ROOT}/dist/bin/cc-safety-net.js" hook --coding-cli',
      },
    ],
  };
  if (
    !Bun.deepEquals(JSON.parse(readFileSync('hooks/hooks.json', 'utf8')), {
      hooks: { PreToolUse: [claudeHook] },
    }) ||
    !Bun.deepEquals(JSON.parse(readFileSync('hooks/claude-code.json', 'utf8')), {
      hooks: { PreToolUse: [claudeHook], PreSkillShellCommand: [claudeHook] },
    })
  ) {
    throw new Error('Claude plugin hook config drifted');
  }
  const codexHooks = JSON.parse(readFileSync('hooks/codex.json', 'utf8')) as {
    hooks: { PreToolUse: Array<{ hooks: Array<{ command: string }> }> };
  };
  const codexCommand = codexHooks.hooks.PreToolUse[0]?.hooks[0]?.command;
  if (codexCommand !== 'node "${PLUGIN_ROOT}/dist/bin/cc-safety-net.js" hook --codex') {
    throw new Error('Codex plugin hook target drifted');
  }
  if (
    !Bun.deepEquals(JSON.parse(readFileSync('hooks/cursor.json', 'utf8')), {
      version: 1,
      hooks: {
        preToolUse: [
          {
            command: 'node "${CURSOR_PLUGIN_ROOT}/dist/bin/cc-safety-net.js" hook --cursor',
            timeout: 30,
            failClosed: true,
          },
        ],
      },
    })
  ) {
    throw new Error('Cursor plugin hook config drifted');
  }
  run(['node', '--check', 'dist/bin/cc-safety-net.js']);
  run(['git', 'ls-files', '--error-unmatch', 'assets/cc-safety-net.schema.json']);
  run(['git', 'ls-files', '--error-unmatch', '.claude-plugin/plugin.json']);
  run(['git', 'ls-files', '--error-unmatch', '.codex-plugin/plugin.json']);
  run(['git', 'ls-files', '--error-unmatch', '.cursor-plugin/plugin.json']);
  run(['git', 'ls-files', '--error-unmatch', 'hooks/hooks.json']);
  run(['git', 'ls-files', '--error-unmatch', 'hooks/claude-code.json']);
  run(['git', 'ls-files', '--error-unmatch', 'hooks/codex.json']);
  run(['git', 'ls-files', '--error-unmatch', 'hooks/cursor.json']);
  run(['git', 'ls-files', '--error-unmatch', codexPlugin.interface.logo.slice(2)]);
  console.log(`Verified repository plugin v${pkg.version}`);
}

if (import.meta.main) verifyRepositoryPlugin();
