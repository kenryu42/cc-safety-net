interface SecretProtectionRuleMetadata {
  id: string;
  category: string;
  label: string;
  description: string;
}

type SecretProtectionCodingCliRule = Omit<SecretProtectionRuleMetadata, 'description'> & {
  paths: readonly string[];
};

type SecretProtectionMatcherRule = SecretProtectionRuleMetadata & {
  basename?: string;
  extension?: string;
  pattern?: RegExp;
  prefix?: string;
  suffix?: string;
  suffixParts?: readonly string[];
};

function basenameRule(id: string, basename: string, description: string) {
  return {
    id,
    category: 'Basename',
    label: basename,
    description,
    basename,
  } as const;
}

export const SECRET_BASENAME_RULES = [
  basenameRule('secret.basename.env', '.env', 'Blocks exact .env files.'),
  basenameRule('secret.basename.npmrc', '.npmrc', 'Blocks npm credential config files.'),
  basenameRule(
    'secret.basename.pypirc',
    '.pypirc',
    'Blocks Python package index credential files.',
  ),
  basenameRule('secret.basename.netrc', '.netrc', 'Blocks machine login credential files.'),
  basenameRule(
    'secret.basename.git-credentials',
    '.git-credentials',
    'Blocks Git credential storage files.',
  ),
  basenameRule('secret.basename.id-rsa', 'id_rsa', 'Blocks RSA private key basenames.'),
  basenameRule('secret.basename.id-ed25519', 'id_ed25519', 'Blocks Ed25519 private key basenames.'),
  basenameRule('secret.basename.id-ecdsa', 'id_ecdsa', 'Blocks ECDSA private key basenames.'),
  basenameRule(
    'secret.basename.credentials',
    'credentials',
    'Blocks generic credentials file basenames.',
  ),
] as const satisfies readonly SecretProtectionMatcherRule[];

export const SECRET_ENV_VARIANT_RULE = {
  id: 'secret.pattern.env-variant',
  category: 'Pattern',
  label: '.env.*',
  description: 'Blocks environment-specific .env variants.',
} as const satisfies SecretProtectionRuleMetadata;

const SECRET_HOME_PATH_CONFIG_VARIANT_SUFFIXES = [
  '.bak',
  '.backup',
  '.copy',
  '.disabled',
  '.old',
  '.orig',
  '.save',
  '.tmp',
] as const;

function homePathRule(id: string, path: string, description: string) {
  return {
    id,
    category: 'Home path',
    label: `~/${path}`,
    description,
    suffixParts: path.split('/'),
  } as const;
}

const homeConfigFiles = [
  {
    id: 'secret.home.kube-config',
    path: '.kube/config',
    description: 'Blocks home Kubernetes config files.',
  },
  {
    id: 'secret.home.docker-config',
    path: '.docker/config.json',
    description: 'Blocks home Docker credential config files.',
  },
];

export const SECRET_HOME_PATH_RULES = [
  homePathRule('secret.home.ssh', '.ssh', 'Blocks home SSH configuration and key paths.'),
  homePathRule('secret.home.aws', '.aws', 'Blocks home AWS credential and config paths.'),
  homePathRule('secret.home.gcp', '.gcp', 'Blocks home GCP credential paths.'),
  homePathRule(
    'secret.home.gcloud-config',
    '.config/gcloud',
    'Blocks home Google Cloud SDK credential paths.',
  ),
  ...homeConfigFiles.map(({ id, path, description }) => homePathRule(id, path, description)),
  ...homeConfigFiles.flatMap(({ id, path }) =>
    SECRET_HOME_PATH_CONFIG_VARIANT_SUFFIXES.map((suffix) =>
      homePathRule(
        `${id}.${suffix.slice(1)}`,
        `${path}${suffix}`,
        `Blocks home ~/${path}${suffix} credential backup files.`,
      ),
    ),
  ),
  homePathRule(
    'secret.home.gh-hosts',
    '.config/gh/hosts.yml',
    'Blocks GitHub CLI host credential files.',
  ),
] as const satisfies readonly SecretProtectionMatcherRule[];

const SECRET_CODING_CLI_CONFIG_CATEGORY = 'Coding CLI config';

function cliCredentials<Id extends string>(id: Id, name: string, paths: readonly string[]) {
  return { id, category: 'Coding CLI credential', label: `${name} credentials`, paths } as const;
}

function cliConfig<Id extends string>(id: Id, name: string, paths: readonly string[]) {
  return {
    id,
    category: SECRET_CODING_CLI_CONFIG_CATEGORY,
    label: `${name} config`,
    paths,
  } as const;
}

export const SECRET_CODING_CLI_RULES = [
  cliCredentials('secret.cli.claude-code', 'Claude Code', ['~/.claude/.credentials.json']),
  cliConfig('secret.cli.claude-code.config', 'Claude Code', [
    '~/.claude/settings.json',
    '~/.claude/settings.local.json',
    '~/.claude.json',
    '<project>/.claude/settings.json',
    '<project>/.claude/settings.local.json',
    '<project>/.mcp.json',
  ]),
  {
    id: 'secret.cli.antigravity',
    category: SECRET_CODING_CLI_CONFIG_CATEGORY,
    label: 'Antigravity CLI hook and plugin config',
    paths: [
      '~/.gemini/config/hooks.json',
      '~/.gemini/config/mcp_config.json',
      '~/.gemini/config/config.json',
      '~/.gemini/config/plugins/cc-safety-net/hooks.json',
    ],
  },
  cliCredentials('secret.cli.codex', 'Codex', [
    '~/.codex/auth.json',
    '~/.codex/.credentials.json',
    '~/.codex/secrets',
    '~/.codex/.sandbox-secrets',
  ]),
  cliConfig('secret.cli.codex.config', 'Codex', [
    '~/.codex/config.toml',
    '~/.codex/<name>.config.toml',
    '<project>/.codex/config.toml',
  ]),
  cliCredentials('secret.cli.gemini', 'Gemini CLI', [
    '~/.gemini/oauth_creds.json',
    '~/.gemini/mcp-oauth-tokens.json',
    '~/.gemini/a2a-oauth-tokens.json',
    '~/.gemini/gemini-credentials.json',
  ]),
  cliConfig('secret.cli.gemini.config', 'Gemini CLI', [
    '~/.gemini/settings.json',
    '~/.gemini/google_accounts.json',
    '<project>/.gemini/settings.json',
    '/Library/Application Support/GeminiCli/settings.json',
    '/etc/gemini-cli/settings.json',
  ]),
  cliCredentials('secret.cli.copilot-cli', 'GitHub Copilot CLI', [
    '~/.copilot/config.json',
    '~/.copilot/mcp-oauth-config',
    '~/.copilot/mcp-secrets',
  ]),
  cliConfig('secret.cli.copilot-cli.config', 'GitHub Copilot CLI', ['~/.copilot/mcp-config.json']),
  cliCredentials('secret.cli.kimi-code', 'Kimi Code', [
    '~/.kimi-code/server.token',
    '~/.kimi-code/credentials',
    '~/.kimi/credentials',
    '~/.kimi/mcp-oauth',
  ]),
  cliConfig('secret.cli.kimi-code.config', 'Kimi Code', [
    '~/.kimi-code/config.toml',
    '~/.kimi-code/mcp.json',
    '~/.kimi/config.toml',
    '~/.kimi/config.json',
    '~/.kimi/config.json.bak',
    '~/.kimi/mcp.json',
    '<project>/.kimi-code/mcp.json',
  ]),
  cliCredentials('secret.cli.opencode', 'OpenCode', [
    '~/.local/share/opencode/auth.json',
    '~/.local/share/opencode/mcp-auth.json',
    '~/.local/share/opencode/opencode.db',
  ]),
  cliConfig('secret.cli.opencode.config', 'OpenCode', [
    '~/.config/opencode/opencode.json',
    '~/.config/opencode/opencode.jsonc',
    '~/.config/opencode/config.json',
    '/Library/Application Support/opencode/opencode.json',
    '/etc/opencode/opencode.json',
    '<project>/opencode.json',
    '<project>/opencode.jsonc',
  ]),
  cliCredentials('secret.cli.pi', 'Pi', ['~/.pi/agent/auth.json']),
  cliConfig('secret.cli.pi.config', 'Pi', ['~/.pi/agent/models.json']),
  cliCredentials('secret.cli.amp', 'Amp Code', ['~/.local/share/amp/secrets.json', '~/.amp/oauth']),
  cliConfig('secret.cli.amp.config', 'Amp Code', [
    '~/.config/amp/settings.json',
    '~/.config/amp/settings.jsonc',
    '<project>/.amp/settings.json',
    '<project>/.amp/settings.jsonc',
  ]),
  cliCredentials('secret.cli.cursor', 'Cursor CLI', [
    '~/.cursor/auth.json',
    '~/.config/cursor/auth.json',
    '~/.cursor/projects/<name>/mcp-auth.json',
  ]),
  cliConfig('secret.cli.cursor.config', 'Cursor CLI', [
    '~/.cursor/mcp.json',
    '<project>/.cursor/mcp.json',
  ]),
  cliCredentials('secret.cli.grok-build', 'Grok Build', [
    '~/.grok/auth.json',
    '~/.grok/mcp_credentials.json',
  ]),
  cliConfig('secret.cli.grok-build.config', 'Grok Build', [
    '~/.grok/config.toml',
    '~/.grok/managed_config.toml',
    '~/.grok/requirements.toml',
    '<project>/.grok/config.toml',
    '/etc/grok/managed_config.toml',
    '/etc/grok/requirements.toml',
  ]),
  cliCredentials('secret.cli.droid', 'Factory Droid', [
    '~/.factory/auth.encrypted',
    '~/.factory/auth.v2.file',
    '~/.factory/auth.v2.key',
    '~/.factory/auth.v2.loginkeychain',
  ]),
  cliConfig('secret.cli.droid.config', 'Factory Droid', [
    '~/.factory/settings.json',
    '~/.factory/hooks.json',
    '~/.factory/mcp.json',
    '<project>/.factory/mcp.json',
  ]),
  cliCredentials('secret.cli.devin', 'Devin CLI', [
    '~/.local/share/devin/credentials.toml',
    '~/.local/share/devin/mcp/oauth',
  ]),
  cliConfig('secret.cli.devin.config', 'Devin CLI', ['~/.config/devin/config.json']),
] as const satisfies readonly SecretProtectionCodingCliRule[];

const SECRET_VARIANT_PREFIXES = [
  { prefix: 'id_rsa', id: 'secret.variant.id-rsa' },
  { prefix: 'id_dsa', id: 'secret.variant.id-dsa' },
  { prefix: 'id_ed25519', id: 'secret.variant.id-ed25519' },
  { prefix: 'id_ecdsa', id: 'secret.variant.id-ecdsa' },
  { prefix: 'credentials', id: 'secret.variant.credentials' },
] as const;

const SECRET_DOT_VARIANT_SUFFIXES = [
  '.bak',
  '.backup',
  '.copy',
  '.disabled',
  '.key',
  '.old',
  '.orig',
  '.pem',
  '.save',
  '.tmp',
] as const;

export const SECRET_VARIANT_SEPARATOR_RULES = SECRET_VARIANT_PREFIXES.map(({ prefix, id }) => ({
  id: `${id}.separator`,
  category: 'Variant',
  label: `${prefix}-* / ${prefix}_*`,
  description: `Blocks ${prefix} variants with dash or underscore suffixes.`,
  prefix,
})) satisfies readonly SecretProtectionMatcherRule[];

export const SECRET_VARIANT_DOT_SUFFIX_RULES = SECRET_VARIANT_PREFIXES.flatMap(({ prefix, id }) =>
  SECRET_DOT_VARIANT_SUFFIXES.map((suffix) => ({
    id: `${id}.${suffix.slice(1)}`,
    category: 'Variant',
    label: `${prefix}${suffix}`,
    description: `Blocks ${prefix}${suffix} private credential variants.`,
    prefix,
    suffix,
  })),
) satisfies readonly SecretProtectionMatcherRule[];

export const SECRET_BROAD_SSH_KEY_BASENAME_RULE = {
  id: 'secret.pattern.ssh-key-basename',
  category: 'Pattern',
  label: '*_(rsa|dsa|ed25519|ecdsa)',
  description: 'Blocks extensionless SSH private key-like basenames.',
  pattern: /^.*_(rsa|dsa|ed25519|ecdsa)$/,
} as const satisfies SecretProtectionMatcherRule;

export const SECRET_EXTENSION_RULES = [
  'agilekeychain',
  'asc',
  'bek',
  'cscfg',
  'fve',
  'gnucash',
  'jks',
  'keychain',
  'kwallet',
  'mdf',
  'ovpn',
  'p12',
  'pcap',
  'pem',
  'pfx',
  'pkcs12',
  'psafe3',
  'rdp',
  'sdf',
  'tblk',
  'tpm',
].map((extension) => ({
  id: `secret.ext.${extension}`,
  category: 'Extension',
  label: `.${extension}`,
  description: `Blocks files with the .${extension} extension.`,
  extension,
})) satisfies readonly SecretProtectionMatcherRule[];

export const SECRET_EXTENSION_PATTERN_RULES = [
  {
    id: 'secret.ext-pattern.key',
    category: 'Extension pattern',
    label: '.key / .keypair',
    description: 'Blocks key and keypair extension patterns.',
    pattern: /^key(pair)?$/,
  },
  {
    id: 'secret.ext-pattern.keystore',
    category: 'Extension pattern',
    label: '.keystore / .keyring',
    description: 'Blocks keystore and keyring extension patterns.',
    pattern: /^key(store|ring)$/,
  },
  {
    id: 'secret.ext-pattern.kdbx',
    category: 'Extension pattern',
    label: '.kdb / .kdbx',
    description: 'Blocks KeePass database extension patterns.',
    pattern: /^kdbx?$/,
  },
] as const satisfies readonly SecretProtectionMatcherRule[];

export const SECRET_PROTECTION_RULE_METADATA = [
  ...SECRET_BASENAME_RULES,
  SECRET_ENV_VARIANT_RULE,
  ...SECRET_HOME_PATH_RULES,
  ...SECRET_VARIANT_SEPARATOR_RULES,
  ...SECRET_VARIANT_DOT_SUFFIX_RULES,
  SECRET_BROAD_SSH_KEY_BASENAME_RULE,
  ...SECRET_EXTENSION_RULES,
  ...SECRET_EXTENSION_PATTERN_RULES,
  ...SECRET_CODING_CLI_RULES,
].map((rule) => ({
  id: rule.id,
  category: rule.category,
  label: rule.label,
  ...(rule.category === SECRET_CODING_CLI_CONFIG_CATEGORY ? { defaultOff: true } : {}),
  ...('paths' in rule ? { paths: rule.paths } : { description: rule.description }),
}));

export const SECRET_DEFAULT_OFF_RULE_ID_SET = new Set<string>(
  SECRET_CODING_CLI_RULES.flatMap((rule) =>
    rule.category === SECRET_CODING_CLI_CONFIG_CATEGORY ? [rule.id] : [],
  ),
);

export const SECRET_PROTECTION_RULE_ID_SET = new Set<string>(
  SECRET_PROTECTION_RULE_METADATA.map((rule) => rule.id),
);
