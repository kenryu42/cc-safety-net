import { describe, expect, test } from 'bun:test';
import {
  findHookIntegrationByFlag as portedFindByFlag,
  findLegacyTopLevelHookIntegration as portedFindLegacy,
} from '@/entries/hook-integrations';
import {
  type IntegrationId,
  getIntegrationDisplayName as portedDisplayName,
  integrationDisplayNames as portedDisplayNames,
  installIntegrationMetadata as portedInstallMetadata,
  runtimeHookIntegrationMetadata as portedRuntimeMetadata,
} from '@/hosts/catalog';

const HOOK_ARGS: readonly (readonly [readonly string[], string | undefined])[] = [
  [[], undefined],
  [['--kimi-code'], 'kimi-code'],
  [['-kc'], 'kimi-code'],
  [['--mistral-vibe'], 'mistral-vibe'],
  [['-mv'], 'mistral-vibe'],
  [['--qwen-code'], 'qwen-code'],
  [['-qc'], 'qwen-code'],
  [['--coding-cli'], 'claude-code'],
  [['--claude-code'], 'claude-code'],
  [['-cc'], 'claude-code'],
  [['--agy-cli'], 'antigravity-cli'],
  [['-ac'], 'antigravity-cli'],
  [['--codex'], 'codex'],
  [['-cx'], 'codex'],
  [['--cursor'], 'cursor'],
  [['--devin'], 'devin'],
  [['-dv'], 'devin'],
  [['--droid'], 'droid'],
  [['-fd'], 'droid'],
  [['--gemini-cli'], 'gemini-cli'],
  [['--copilot-cli'], 'copilot-cli'],
  [['--grok-build'], 'grok-build'],
  [['--hermes-agent'], 'hermes-agent'],
  [['--cursor', '--kimi-code'], undefined],
  [['--kimi-code', 'extra'], undefined],
  [['--kimi-code', '--unknown'], undefined],
  [['--help'], undefined],
];

const LEGACY_FLAGS: readonly (readonly [string | undefined, string | undefined])[] = [
  ['-cc', 'claude-code'],
  ['--claude-code', 'claude-code'],
  ['-cp', 'copilot-cli'],
  ['--copilot-cli', 'copilot-cli'],
  ['-gc', 'gemini-cli'],
  ['--gemini-cli', 'gemini-cli'],
  ['--cursor', undefined],
  ['--statusline', undefined],
  [undefined, undefined],
];

const HOOK_TABLE = [
  {
    id: 'antigravity-cli',
    displayName: 'Antigravity CLI',
    description: 'Run as Antigravity CLI PreToolUse hook',
    flags: ['-ac', '--agy-cli'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'claude-code',
    displayName: 'Coding CLI',
    description: 'Run as Coding CLI PreToolUse hook',
    flags: ['-cc', '--coding-cli'],
    legacyFlags: ['--claude-code'],
    legacyTopLevelFlags: ['-cc', '--claude-code'],
  },
  {
    id: 'codex',
    displayName: 'Codex',
    description: 'Run as a Codex PreToolUse hook',
    flags: ['-cx', '--codex'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'cursor',
    displayName: 'Cursor',
    description: 'Run as Cursor preToolUse hook',
    flags: ['-cu', '--cursor'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'devin',
    displayName: 'Devin CLI',
    description: 'Run as Devin CLI PreToolUse hook',
    flags: ['-dv', '--devin'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'droid',
    displayName: 'Factory Droid',
    description: 'Run as Factory Droid PreToolUse hook',
    flags: ['-fd', '--droid'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'gemini-cli',
    displayName: 'Gemini CLI',
    description: 'Run as Gemini CLI BeforeTool hook',
    flags: ['-gc', '--gemini-cli'],
    legacyFlags: [],
    legacyTopLevelFlags: ['-gc', '--gemini-cli'],
  },
  {
    id: 'copilot-cli',
    displayName: 'GitHub Copilot CLI',
    description: 'Run as GitHub Copilot CLI PreToolUse hook',
    flags: ['-cp', '--copilot-cli'],
    legacyFlags: [],
    legacyTopLevelFlags: ['-cp', '--copilot-cli'],
  },
  {
    id: 'grok-build',
    displayName: 'Grok Build',
    description: 'Run as Grok Build PreToolUse hook',
    flags: ['-gb', '--grok-build'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'hermes-agent',
    displayName: 'Hermes Agent',
    description: 'Run as Hermes Agent pre_tool_call hook',
    flags: ['-ha', '--hermes-agent'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'kimi-code',
    displayName: 'Kimi Code',
    description: 'Run as Kimi Code PreToolUse hook',
    flags: ['-kc', '--kimi-code'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'mistral-vibe',
    displayName: 'Mistral Vibe',
    description: 'Run as Mistral Vibe pre_tool hook',
    flags: ['-mv', '--mistral-vibe'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
  {
    id: 'qwen-code',
    displayName: 'Qwen Code',
    description: 'Run as Qwen Code PreToolUse hook',
    flags: ['-qc', '--qwen-code'],
    legacyFlags: [],
    legacyTopLevelFlags: [],
  },
] as const;

const idOf = (integration: { id: string } | undefined): string | undefined => integration?.id;

describe('the hook table', () => {
  test('resolves one integration per hook argument list', () => {
    expect(HOOK_ARGS.map(([args]) => idOf(portedFindByFlag(args)))).toEqual(
      HOOK_ARGS.map(([, id]) => id),
    );
  });

  test('resolves the legacy top-level flags it still answers for', () => {
    expect(LEGACY_FLAGS.map(([flag]) => idOf(portedFindLegacy(flag)))).toEqual(
      LEGACY_FLAGS.map(([, id]) => id),
    );
  });

  test('carries the flags and the help text the bin lists, in order', () => {
    expect(portedRuntimeMetadata).toEqual(HOOK_TABLE as never);
  });
});

describe('the host catalog', () => {
  test('names an install flag, an artifact kind and a probe for every host', () => {
    expect(portedInstallMetadata).toEqual([
      { id: 'amp', flag: '--amp', artifactKind: 'plugin', probeCommand: ['amp', '--version'] },
      {
        id: 'antigravity-cli',
        flag: '--agy-cli',
        artifactKind: 'plugin',
        probeCommand: ['agy', '--version'],
      },
      {
        id: 'claude-code',
        flag: '--claude-code',
        artifactKind: 'plugin',
        probeCommand: ['claude', '--version'],
      },
      {
        id: 'codex',
        flag: '--codex',
        artifactKind: 'plugin',
        probeCommand: ['codex', '--version'],
      },
      {
        id: 'cursor',
        flag: '--cursor',
        artifactKind: 'hook config',
        probeCommand: ['cursor', '--version'],
      },
      {
        id: 'deepseek-harness',
        flag: '--deepseek-harness',
        artifactKind: 'package',
        probeCommand: ['npx', '--offline', '--no-install', '@deepseek-ai/dsh', '--version'],
      },
      {
        id: 'devin',
        flag: '--devin',
        artifactKind: 'hook config',
        probeCommand: ['devin', '--version'],
      },
      {
        id: 'droid',
        flag: '--droid',
        artifactKind: 'hook config',
        probeCommand: ['droid', '--version'],
      },
      {
        id: 'gemini-cli',
        flag: '--gemini-cli',
        artifactKind: 'extension',
        probeCommand: ['gemini', '--version'],
      },
      {
        id: 'copilot-cli',
        flag: '--copilot-cli',
        artifactKind: 'plugin',
        probeCommand: ['copilot', '--version'],
      },
      {
        id: 'grok-build',
        flag: '--grok-build',
        artifactKind: 'hook config',
        probeCommand: ['grok', '--version'],
      },
      {
        id: 'hermes-agent',
        flag: '--hermes-agent',
        artifactKind: 'plugin',
        probeCommand: ['hermes', '--version'],
      },
      {
        id: 'kimi-code',
        flag: '--kimi-code',
        artifactKind: 'hook config',
        probeCommand: ['kimi', '--version'],
      },
      {
        id: 'mistral-vibe',
        flag: '--mistral-vibe',
        artifactKind: 'hook config',
        probeCommand: ['vibe', '--version'],
      },
      {
        id: 'oh-my-pi',
        flag: '--omp',
        artifactKind: 'package',
        probeCommand: ['omp', '--version'],
      },
      {
        id: 'openclaw',
        flag: '--openclaw',
        artifactKind: 'plugin',
        probeCommand: ['openclaw', '--version'],
      },
      {
        id: 'opencode',
        flag: '--opencode',
        artifactKind: 'plugin',
        probeCommand: ['opencode', '--version'],
      },
      { id: 'pi', flag: '--pi', artifactKind: 'package', probeCommand: ['pi', '--version'] },
      {
        id: 'qwen-code',
        flag: '--qwen-code',
        artifactKind: 'hook config',
        probeCommand: ['qwen', '--version'],
      },
      {
        id: 'vscode',
        flag: '--vscode',
        artifactKind: 'plugin',
        probeCommand: ['code', '--version'],
      },
    ]);
  });

  test('names every integration the way the CLI prints it', () => {
    expect(portedDisplayNames).toEqual({
      amp: 'Amp Code',
      'antigravity-cli': 'Antigravity CLI',
      'claude-code': 'Claude Code',
      codex: 'Codex',
      'copilot-cli': 'GitHub Copilot CLI',
      cursor: 'Cursor',
      'deepseek-harness': 'DeepSeek Harness',
      devin: 'Devin CLI',
      droid: 'Factory Droid',
      'gemini-cli': 'Gemini CLI',
      'grok-build': 'Grok Build',
      'hermes-agent': 'Hermes Agent',
      'kimi-code': 'Kimi Code',
      'mistral-vibe': 'Mistral Vibe',
      openclaw: 'OpenClaw',
      opencode: 'OpenCode',
      pi: 'Pi',
      'oh-my-pi': 'Oh My Pi',
      'qwen-code': 'Qwen Code',
      vscode: 'VS Code',
    });
    for (const id of Object.keys(portedDisplayNames) as IntegrationId[]) {
      expect(portedDisplayName(id), id).toBe(portedDisplayNames[id]);
    }
  });
});
