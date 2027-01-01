type RuntimeMetadata = {
  displayName?: string;
  flags: readonly [string, string];
  legacyFlags?: readonly string[];
  description: string;
  legacyTopLevelFlags: readonly string[];
};

type InstallMetadata = {
  flag: string;
  artifactKind: 'plugin' | 'extension' | 'hook config' | 'package';
  probeCommand: readonly [string, ...string[]];
};

type IntegrationCatalogEntry = {
  id: string;
  displayName: string;
  runtime?: RuntimeMetadata;
  install: InstallMetadata;
};

export const DEEPSEEK_HARNESS_NPM_PROBE = [
  'npx',
  '--offline',
  '--no-install',
  '@deepseek-ai/dsh',
  '--version',
] as const;

export const DEEPSEEK_HARNESS_INSTALLER_NPX_SPEC = '@deepseek-ai/dsh@latest';

export const DEEPSEEK_HARNESS_INSTALLER_NPX_PROBE = [
  'npx',
  '--offline',
  '--no-install',
  DEEPSEEK_HARNESS_INSTALLER_NPX_SPEC,
  '--version',
] as const;

export const CURSOR_AGENT_PROBE = ['cursor-agent', '--version'] as const;

function installWithVersionProbe<
  Flag extends string,
  Kind extends InstallMetadata['artifactKind'],
  Executable extends string,
>(flag: Flag, artifactKind: Kind, executable: Executable) {
  return { flag, artifactKind, probeCommand: [executable, '--version'] } as const;
}

const catalog = [
  {
    id: 'antigravity-cli',
    displayName: 'Antigravity CLI',
    runtime: {
      flags: ['-ac', '--agy-cli'],
      description: 'Run as Antigravity CLI PreToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--agy-cli', 'plugin', 'agy'),
  },
  {
    id: 'claude-code',
    displayName: 'Claude Code',
    runtime: {
      displayName: 'Coding CLI',
      flags: ['-cc', '--coding-cli'],
      legacyFlags: ['--claude-code'],
      description: 'Run as Coding CLI PreToolUse hook',
      legacyTopLevelFlags: ['-cc', '--claude-code'],
    },
    install: installWithVersionProbe('--claude-code', 'plugin', 'claude'),
  },
  {
    id: 'codex',
    displayName: 'Codex',
    runtime: {
      flags: ['-cx', '--codex'],
      description: 'Run as a Codex PreToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--codex', 'plugin', 'codex'),
  },
  {
    id: 'copilot-cli',
    displayName: 'GitHub Copilot CLI',
    runtime: {
      flags: ['-cp', '--copilot-cli'],
      description: 'Run as GitHub Copilot CLI PreToolUse hook',
      legacyTopLevelFlags: ['-cp', '--copilot-cli'],
    },
    install: installWithVersionProbe('--copilot-cli', 'plugin', 'copilot'),
  },
  {
    id: 'gemini-cli',
    displayName: 'Gemini CLI',
    runtime: {
      flags: ['-gc', '--gemini-cli'],
      description: 'Run as Gemini CLI BeforeTool hook',
      legacyTopLevelFlags: ['-gc', '--gemini-cli'],
    },
    install: installWithVersionProbe('--gemini-cli', 'extension', 'gemini'),
  },
  {
    id: 'grok-build',
    displayName: 'Grok Build',
    runtime: {
      flags: ['-gb', '--grok-build'],
      description: 'Run as Grok Build PreToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--grok-build', 'hook config', 'grok'),
  },
  {
    id: 'hermes-agent',
    displayName: 'Hermes Agent',
    runtime: {
      flags: ['-ha', '--hermes-agent'],
      description: 'Run as Hermes Agent pre_tool_call hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--hermes-agent', 'plugin', 'hermes'),
  },
  {
    id: 'kimi-code',
    displayName: 'Kimi Code',
    runtime: {
      flags: ['-kc', '--kimi-code'],
      description: 'Run as Kimi Code PreToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--kimi-code', 'hook config', 'kimi'),
  },
  {
    id: 'mistral-vibe',
    displayName: 'Mistral Vibe',
    runtime: {
      flags: ['-mv', '--mistral-vibe'],
      description: 'Run as Mistral Vibe pre_tool hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--mistral-vibe', 'hook config', 'vibe'),
  },
  {
    id: 'openclaw',
    displayName: 'OpenClaw',
    install: installWithVersionProbe('--openclaw', 'plugin', 'openclaw'),
  },
  {
    id: 'opencode',
    displayName: 'OpenCode',
    install: installWithVersionProbe('--opencode', 'plugin', 'opencode'),
  },
  {
    id: 'pi',
    displayName: 'Pi',
    install: installWithVersionProbe('--pi', 'package', 'pi'),
  },
  {
    id: 'oh-my-pi',
    displayName: 'Oh My Pi',
    install: installWithVersionProbe('--omp', 'package', 'omp'),
  },
  {
    id: 'cursor',
    displayName: 'Cursor',
    runtime: {
      flags: ['-cu', '--cursor'],
      description: 'Run as Cursor preToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--cursor', 'hook config', 'cursor'),
  },
  {
    id: 'deepseek-harness',
    displayName: 'DeepSeek Harness',
    install: {
      flag: '--deepseek-harness',
      artifactKind: 'package',
      probeCommand: DEEPSEEK_HARNESS_NPM_PROBE,
    },
  },
  {
    id: 'devin',
    displayName: 'Devin CLI',
    runtime: {
      flags: ['-dv', '--devin'],
      description: 'Run as Devin CLI PreToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--devin', 'hook config', 'devin'),
  },
  {
    id: 'droid',
    displayName: 'Factory Droid',
    runtime: {
      flags: ['-fd', '--droid'],
      description: 'Run as Factory Droid PreToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--droid', 'hook config', 'droid'),
  },
  {
    id: 'qwen-code',
    displayName: 'Qwen Code',
    runtime: {
      flags: ['-qc', '--qwen-code'],
      description: 'Run as Qwen Code PreToolUse hook',
      legacyTopLevelFlags: [],
    },
    install: installWithVersionProbe('--qwen-code', 'hook config', 'qwen'),
  },
  {
    id: 'vscode',
    displayName: 'VS Code',
    install: installWithVersionProbe('--vscode', 'plugin', 'code'),
  },
  {
    id: 'amp',
    displayName: 'Amp Code',
    install: installWithVersionProbe('--amp', 'plugin', 'amp'),
  },
] as const satisfies readonly IntegrationCatalogEntry[];

export type IntegrationId = (typeof catalog)[number]['id'];
type RuntimeEntry = Extract<(typeof catalog)[number], { runtime: RuntimeMetadata }>;
export type RuntimeHookIntegrationId = RuntimeEntry['id'];

const catalogByDisplayName = catalog
  .slice()
  .sort((a, b) => a.displayName.localeCompare(b.displayName, 'en'));

export const doctorIntegrationOrder = catalogByDisplayName
  .map((integration) => integration.id)
  .sort((a, b) => Number(b === 'claude-code') - Number(a === 'claude-code'));

export const runtimeHookIntegrationMetadata = catalogByDisplayName
  .filter((integration): integration is RuntimeEntry => 'runtime' in integration)
  .map((integration) => ({
    id: integration.id,
    displayName:
      'displayName' in integration.runtime
        ? integration.runtime.displayName
        : integration.displayName,
    flags: integration.runtime.flags,
    legacyFlags: 'legacyFlags' in integration.runtime ? integration.runtime.legacyFlags : [],
    description: integration.runtime.description,
    legacyTopLevelFlags: integration.runtime.legacyTopLevelFlags,
  }));

export const installIntegrationMetadata = catalogByDisplayName.map((integration) => ({
  id: integration.id,
  ...integration.install,
}));

export const integrationDisplayNames = Object.fromEntries(
  catalog.map((integration) => [integration.id, integration.displayName]),
) as Record<IntegrationId, string>;

export function getIntegrationDisplayName(id: IntegrationId): string {
  return integrationDisplayNames[id];
}
