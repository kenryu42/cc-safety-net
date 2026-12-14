import { describe, expect, test } from 'bun:test';
import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { verifyRepositoryPlugin } from '../../scripts/verify-repository-plugin';
import { withTempDir } from '../helpers';

const PLUGIN_FILES = [
  'package.json',
  '.claude-plugin/plugin.json',
  '.codex-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
  'hooks/hooks.json',
  'hooks/claude-code.json',
  'hooks/codex.json',
  'hooks/cursor.json',
];

const verifyIn = (directory: string) => {
  const repository = process.cwd();
  process.chdir(directory);
  try {
    verifyRepositoryPlugin();
  } finally {
    process.chdir(repository);
  }
};

const CLAUDE_HOOK = {
  hooks: [
    {
      type: 'command',
      command: 'node "${CLAUDE_PLUGIN_ROOT}/dist/bin/cc-safety-net.js" hook --coding-cli',
    },
  ],
};

describe('repository plugin verification', () => {
  test.each([
    [
      'hooks/hooks.json names an event, which makes Claude Code 2.1.252 and older drop every hook',
      'hooks/hooks.json',
      { PreToolUse: [CLAUDE_HOOK], PreSkillShellCommand: [CLAUDE_HOOK] },
    ],
    [
      'hooks/claude-code.json drops PreToolUse, the only hook Copilot CLI and Grok Build read',
      'hooks/claude-code.json',
      { PreSkillShellCommand: [CLAUDE_HOOK] },
    ],
    [
      'hooks/claude-code.json runs a different PreToolUse command, so the hook runs twice',
      'hooks/claude-code.json',
      {
        PreToolUse: [{ hooks: [{ ...CLAUDE_HOOK.hooks[0], command: 'cc-safety-net hook -cc' }] }],
        PreSkillShellCommand: [CLAUDE_HOOK],
      },
    ],
  ])('rejects a Claude plugin where %s', async (_name, path, hooks) => {
    await withTempDir('cc-safety-net-verify-plugin-', (directory) => {
      PLUGIN_FILES.forEach((file) => cpSync(file, join(directory, file), { recursive: true }));
      writeFileSync(join(directory, path), JSON.stringify({ hooks }));
      expect(() => verifyIn(directory)).toThrow('Claude plugin hook config drifted');
    });
  });

  test('rejects a Claude manifest that does not load hooks/claude-code.json', async () => {
    await withTempDir('cc-safety-net-verify-plugin-', (directory) => {
      PLUGIN_FILES.forEach((file) => cpSync(file, join(directory, file), { recursive: true }));
      const manifestPath = join(directory, '.claude-plugin', 'plugin.json');
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
      writeFileSync(manifestPath, JSON.stringify({ ...manifest, hooks: undefined }));
      expect(() => verifyIn(directory)).toThrow('Claude plugin hook path drifted');
    });
  });

  test.each([
    ['asks Cursor to block when the hook cannot run', { failClosed: true }],
    ['adds a matcher', { matcher: 'Shell' }],
    ['changes the timeout', { timeout: 5 }],
  ])('rejects a Cursor hook that %s', async (_name, change) => {
    await withTempDir('cc-safety-net-verify-plugin-', (directory) => {
      PLUGIN_FILES.forEach((path) => cpSync(path, join(directory, path), { recursive: true }));
      const cursorHooksPath = join(directory, 'hooks', 'cursor.json');
      const cursorHooks = JSON.parse(readFileSync(cursorHooksPath, 'utf8'));
      cursorHooks.hooks.preToolUse[0] = { ...cursorHooks.hooks.preToolUse[0], ...change };
      writeFileSync(cursorHooksPath, JSON.stringify(cursorHooks));
      expect(() => verifyIn(directory)).toThrow('Cursor plugin hook config drifted');
    });
  });
});
