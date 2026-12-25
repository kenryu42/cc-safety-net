import {
  DESTRUCTIVE_COMMAND_RULE_METADATA,
  type DestructiveCommandRuleId,
} from '@/core/rules/destructive';
import type { DestructiveCommandRuleMatch } from '@/core/rules/types';
import type {
  CommandAnalysisPolicy,
  EffectiveDestructiveCommandRuleState,
  EffectivePolicy,
  EffectiveSafetyCapabilities,
} from './types';

const CATASTROPHIC_DESTRUCTIVE_COMMAND_RULE_IDS = new Set(
  DESTRUCTIVE_COMMAND_RULE_METADATA.filter((rule) => rule.catastrophic).map((rule) => rule.id),
);

export type DestructiveCommandRulePolicy = Pick<
  CommandAnalysisPolicy,
  'destructiveCommandProtectionEnabled' | 'effectiveDestructiveCommandRules'
>;

export function filterDestructiveCommandMatch(
  match: DestructiveCommandRuleMatch | null,
  policy: DestructiveCommandRulePolicy | undefined,
): DestructiveCommandRuleMatch | null {
  if (!match) return null;
  if (CATASTROPHIC_DESTRUCTIVE_COMMAND_RULE_IDS.has(match.id as DestructiveCommandRuleId)) {
    return match;
  }
  if (policy?.destructiveCommandProtectionEnabled === false) return null;
  const effectiveRule = policy?.effectiveDestructiveCommandRules[match.id];
  return effectiveRule && !effectiveRule.enabled ? null : match;
}

export function destructiveCommandRuleIsEnabled(
  policy: DestructiveCommandRulePolicy | undefined,
  id: DestructiveCommandRuleId,
  inheritedEnabled: boolean,
): boolean {
  if (CATASTROPHIC_DESTRUCTIVE_COMMAND_RULE_IDS.has(id)) return true;
  if (policy?.destructiveCommandProtectionEnabled === false) return false;
  return policy?.effectiveDestructiveCommandRules[id]?.enabled ?? inheritedEnabled;
}

export function resolveEffectiveDestructiveCommandRules(
  policy: Pick<
    EffectivePolicy,
    'destructiveCommandProtectionEnabled' | 'destructiveCommandRuleOverrides'
  >,
  capabilities: EffectiveSafetyCapabilities,
): Readonly<Record<string, EffectiveDestructiveCommandRuleState>> {
  return Object.freeze(
    Object.fromEntries(
      DESTRUCTIVE_COMMAND_RULE_METADATA.map((rule) => {
        const capability = rule.activationCapability
          ? capabilities[rule.activationCapability]
          : undefined;
        const inheritedEnabled = capability?.enabled ?? true;
        const override = policy.destructiveCommandRuleOverrides[rule.id];
        if (rule.catastrophic) {
          return [
            rule.id,
            Object.freeze({
              enabled: true,
              inheritedEnabled: true,
              changesInherited: false,
              source: 'catastrophic' as const,
              ...(override ? { override } : {}),
            }),
          ] as const;
        }

        const masterDisabled = !policy.destructiveCommandProtectionEnabled;
        const enabled = !masterDisabled && (override ? override === 'on' : inheritedEnabled);
        const state: EffectiveDestructiveCommandRuleState = {
          enabled,
          inheritedEnabled,
          changesInherited: !masterDisabled && enabled !== inheritedEnabled,
          source: masterDisabled
            ? 'master_disabled'
            : override
              ? 'rule_override'
              : (capability?.source ?? 'built_in_default'),
          ...(rule.activationCapability ? { activationCapability: rule.activationCapability } : {}),
          ...(override ? { override } : {}),
        };
        return [rule.id, Object.freeze(state)] as const;
      }),
    ),
  );
}

export function createCommandAnalysisPolicy(
  policy: EffectivePolicy,
  capabilities: EffectiveSafetyCapabilities,
): CommandAnalysisPolicy {
  return Object.freeze({
    ...policy,
    effectiveDestructiveCommandRules: resolveEffectiveDestructiveCommandRules(policy, capabilities),
  });
}
