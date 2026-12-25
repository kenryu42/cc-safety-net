import { SECRET_DEFAULT_OFF_RULE_ID_SET } from '@/core/rules/secret';
import { SAFETY_LEVEL_CAPABILITIES, SAFETY_OVERRIDE_KEYS } from './safety-level';
import type { GuiPolicy, PolicySafetyLevel } from './types';

const LEVEL_RANK: Record<PolicySafetyLevel, number> = { standard: 0, strict: 1, paranoid: 2 };

export type ProjectPolicyProjection = {
  safety?: Partial<GuiPolicy['safety']>;
  workflow?: Partial<GuiPolicy['workflow']>;
  destructive_command_protection?: Partial<
    Pick<GuiPolicy['destructive_command_protection'], 'enabled' | 'overrides' | 'allow_paths'>
  >;
  secret_protection?: Partial<
    Pick<GuiPolicy['secret_protection'], 'enabled' | 'overrides' | 'deny_paths' | 'allow_paths'>
  >;
};

const PROTECTIONS = ['destructive_command_protection', 'secret_protection'] as const;
type Protection = (typeof PROTECTIONS)[number];
type Weakening = { field: string; message: string };

export function mergeProjectPolicy(
  user: GuiPolicy,
  project: ProjectPolicyProjection,
  tightenOnly = false,
  sessionLevel = user.safety.level,
): { policy: GuiPolicy; weakenings: readonly string[] } {
  const weakenings = collectWeakenings(user, project, sessionLevel);
  const ignored = new Set(tightenOnly ? weakenings.map((weakening) => weakening.field) : []);
  const kept = <T>(field: string, value: T | undefined) => (ignored.has(field) ? undefined : value);
  const keptEntries = <T>(field: string, entries: Record<string, T> | undefined) =>
    Object.fromEntries(
      Object.entries(entries ?? {}).filter(([key]) => !ignored.has(`${field}.${key}`)),
    );
  const protection = (section: Protection) => ({
    enabled: kept(`${section}.enabled`, project[section]?.enabled) ?? user[section].enabled,
    overrides: {
      ...user[section].overrides,
      ...keptEntries(`${section}.overrides`, project[section]?.overrides),
    },
  });
  const allowPaths = (section: Protection) =>
    unionPaths(
      user[section].allow_paths,
      project[section]?.allow_paths?.filter(
        (path) => !ignored.has(`${section}.allow_paths.${path}`),
      ),
    );
  const policy: GuiPolicy = {
    version: 1,
    safety: {
      level: kept('safety.level', project.safety?.level) ?? user.safety.level,
      overrides: {
        ...user.safety.overrides,
        ...keptEntries('safety.overrides', project.safety?.overrides),
      },
    },
    workflow: {
      worktree_mode:
        kept('workflow.worktree_mode', project.workflow?.worktree_mode) ??
        user.workflow.worktree_mode,
    },
    destructive_command_protection: {
      ...protection('destructive_command_protection'),
      allow_paths: allowPaths('destructive_command_protection'),
    },
    secret_protection: {
      ...protection('secret_protection'),
      deny_paths: unionPaths(
        user.secret_protection.deny_paths,
        project.secret_protection?.deny_paths,
      ),
      allow_paths: allowPaths('secret_protection'),
    },
    audit: user.audit,
  };
  return { policy, weakenings: weakenings.map((weakening) => weakening.message) };
}

function unionPaths(user: readonly string[], project: readonly string[] | undefined): string[] {
  return [...new Set([...user, ...(project ?? [])])];
}

function collectWeakenings(
  user: GuiPolicy,
  project: ProjectPolicyProjection,
  sessionLevel: PolicySafetyLevel,
): Weakening[] {
  const level = project.safety?.level;
  const capabilities = SAFETY_LEVEL_CAPABILITIES[sessionLevel];
  const weakenings: Weakening[] = [];
  const report = (field: string, message: string) => {
    weakenings.push({ field, message: `project policy ${message}` });
  };
  if (level && LEVEL_RANK[level] < LEVEL_RANK[user.safety.level]) {
    report('safety.level', `lowers level: ${user.safety.level} -> ${level}`);
  }
  for (const key of SAFETY_OVERRIDE_KEYS) {
    if (
      project.safety?.overrides?.[key] === false &&
      (user.safety.overrides[key] ?? capabilities[key])
    ) {
      report(`safety.overrides.${key}`, `disables ${key}`);
    }
  }
  if (project.workflow?.worktree_mode === true && !user.workflow.worktree_mode) {
    report('workflow.worktree_mode', 'enables worktree mode relaxations');
  }
  if (
    project.destructive_command_protection?.enabled === false &&
    user.destructive_command_protection.enabled
  ) {
    report('destructive_command_protection.enabled', 'disables destructive command protection');
  }
  if (project.secret_protection?.enabled === false && user.secret_protection.enabled) {
    report('secret_protection.enabled', 'disables secret protection');
  }

  for (const section of PROTECTIONS) {
    if (!user[section].enabled) continue;
    for (const [id, override] of Object.entries(project[section]?.overrides ?? {})) {
      if (override !== 'off') continue;
      const setting = user[section].overrides[id];
      if (setting === 'off') continue;
      if (
        section === 'secret_protection' &&
        setting !== 'on' &&
        SECRET_DEFAULT_OFF_RULE_ID_SET.has(id)
      )
        continue;
      report(`${section}.overrides.${id}`, `disables rule ${id}`);
    }
  }
  for (const section of PROTECTIONS) {
    if (!user[section].enabled) continue;
    const kind = section === 'secret_protection' ? 'secret' : 'destructive';
    project[section]?.allow_paths?.forEach((path) => {
      if (!user[section].allow_paths.includes(path)) {
        report(`${section}.allow_paths.${path}`, `adds ${kind} allow path: ${path}`);
      }
    });
  }
  return weakenings;
}
