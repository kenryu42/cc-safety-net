import type { Environment } from '@/core/environment';
import { ENV_FLAGS, type EnvFlag, envFlagIsSet, getEnvFlagValue } from '@/core/policy/env';
import type { EnvVarInfo } from '@/hosts/doctor-types';

export function getEnvironmentInfo(environment: Environment): EnvVarInfo[] {
  const describe = (flag: EnvFlag, description: string, defaultBehavior = 'off'): EnvVarInfo => ({
    name: flag.name,
    value: getEnvFlagValue(flag, environment.env),
    isSet: envFlagIsSet(flag, environment.env),
    legacyName: flag.legacyName,
    legacyValue: flag.legacyName ? environment.env.get(flag.legacyName) : undefined,
    legacyIsSet: flag.legacyName ? environment.env.get(flag.legacyName) !== undefined : undefined,
    description,
    defaultBehavior,
  });

  return [
    describe(ENV_FLAGS.level, 'Safety level preset: standard, strict, or paranoid', 'standard'),
    describe(ENV_FLAGS.strict, 'Legacy; equivalent to safety.overrides.fail_closed', 'permissive'),
    describe(
      ENV_FLAGS.paranoid,
      'Legacy; equivalent to safety.overrides.paranoid_rm and paranoid_interpreters',
    ),
    describe(ENV_FLAGS.paranoidRm, 'Legacy; equivalent to safety.overrides.paranoid_rm'),
    describe(
      ENV_FLAGS.paranoidInterpreters,
      'Legacy; equivalent to safety.overrides.paranoid_interpreters',
    ),
    describe(ENV_FLAGS.worktree, 'Allow local git discards in linked worktrees'),
    describe(ENV_FLAGS.debug, 'Print diagnostic messages to stderr'),
    describe(
      ENV_FLAGS.auditScope,
      'Command decisions recorded: all, or blocked (privacy-minimizing, denials only)',
      'all',
    ),
    describe(
      ENV_FLAGS.projectTightenOnly,
      'Ignore project policy settings that weaken the user policy',
    ),
    describe(
      ENV_FLAGS.blockOnHookFailure,
      'Block a tool call when CC Safety Net fails before reaching a verdict',
      'off (allow and report on stderr)',
    ),
    {
      name: 'CC_SAFETY_NET_HOME',
      value: environment.env.get('CC_SAFETY_NET_HOME'),
      isSet: environment.env.get('CC_SAFETY_NET_HOME') !== undefined,
      description: 'Override user-scope config/cache directory',
      defaultBehavior: '~/.cc-safety-net',
    },
  ];
}
