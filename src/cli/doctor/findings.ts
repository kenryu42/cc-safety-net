import { resolveAuditScope } from '@/core/policy/env';
import { getIntegrationDisplayName } from '@/hosts/catalog';
import type {
  DoctorFinding,
  DoctorFindingSeverity,
  DoctorReport,
  ProtectedDirectoryIssue,
  ProtectedDirectoryKind,
} from '@/hosts/doctor-types';

type DoctorFacts = Omit<DoctorReport, 'findings'>;

const severityOrder: Record<DoctorFindingSeverity, number> = {
  error: 0,
  warning: 1,
  info: 2,
};

const directoryKinds: ProtectedDirectoryKind[] = ['policy', 'config', 'audit'];

function describeDirectoryIssues(issues: ProtectedDirectoryIssue[]): string {
  return issues
    .map((issue) => {
      if (issue === 'ownership') return 'is not owned by the current user';
      if (issue === 'permissions') return 'has unsafe permissions';
      if (issue === 'symlink') return 'is a symbolic link';
      return 'is not a directory';
    })
    .join(' and ');
}

export function deriveDoctorFindings(report: DoctorFacts): DoctorFinding[] {
  const findings: DoctorFinding[] = [];
  if (report.hooks.length > 0 && report.hooks.every((hook) => !hook.configured)) {
    findings.push({
      checkId: 'integration.none-configured',
      severity: 'error',
      title: 'No integration configured',
      detail: 'CC Safety Net is not connected to any supported coding-agent integration.',
      fixHint: 'Run `cc-safety-net install` and configure at least one integration.',
    });
  }
  for (const hook of report.hooks) {
    if (hook.inspectionStatus !== 'failed') continue;
    const integration = getIntegrationDisplayName(hook.platform);
    findings.push({
      checkId: 'integration.inspection-failed',
      severity: 'error',
      title: `${integration} inspection failed`,
      detail: `Doctor could not verify the ${integration} integration configuration.`,
      fixHint: `Correct the reported ${integration} configuration error, then run \`cc-safety-net doctor\` again.`,
      integration: hook.platform,
    });
  }
  for (const scope of ['user', 'project'] as const) {
    const config = report[`${scope}Config`];
    if (!config.exists || config.valid) continue;
    findings.push({
      checkId: `config.${scope}-invalid`,
      severity: 'error',
      title: `${scope === 'user' ? 'User' : 'Project'} configuration is invalid`,
      detail: `Doctor could not load a valid ${scope} rules configuration.`,
      fixHint: 'Run `cc-safety-net rule verify`, correct the reported error, then rerun doctor.',
      path: config.path,
    });
  }
  if (report.configState.state === 'degraded') {
    findings.push({
      checkId: 'config.runtime-degraded',
      severity: 'warning',
      title: 'Runtime is enforcing a fallback configuration',
      detail: `The rejected candidate configuration is not active: ${report.configState.reason}`,
      fixHint:
        'Fix the file named in the reason, or run `cc-safety-net rule update` to vendor a remote source, then rerun doctor.',
    });
  }
  if (report.v2Leftovers?.length) {
    findings.push({
      checkId: 'config.v2-leftovers',
      severity: 'info',
      title: 'Rulebook lock and cache leftovers detected',
      detail: `Files an earlier version left behind are no longer read: ${report.v2Leftovers.join(', ')}.`,
      fixHint:
        'Run `cc-safety-net rule sync` (add `--global` for user scope) to migrate them, then rerun doctor.',
    });
  }
  if (report.legacyConfigs?.length) {
    findings.push({
      checkId: 'config.legacy-ignored',
      severity: 'warning',
      title: 'Legacy inline rule configs are ignored',
      detail: `CC Safety Net no longer loads these files, so their rules enforce nothing: ${report.legacyConfigs.join(', ')}.`,
      fixHint:
        'Run `cc-safety-net rule migrate` to convert them (add `--cleanup` to delete each file once it is converted), then rerun doctor.',
    });
  }
  const auditScope = report.environment.find((item) => item.name === 'CC_SAFETY_NET_AUDIT_SCOPE');
  if (resolveAuditScope(auditScope?.value) === 'invalid') {
    findings.push({
      checkId: 'environment.audit-scope-invalid',
      severity: 'warning',
      title: 'Audit scope value is invalid',
      detail:
        'CC_SAFETY_NET_AUDIT_SCOPE is not `all` or `blocked`, so allowed command decisions are not recorded.',
      fixHint: 'Set CC_SAFETY_NET_AUDIT_SCOPE to `all` or `blocked`, then restart the integration.',
    });
  }
  for (const kind of directoryKinds) {
    for (const directory of report.posture.directories) {
      if (directory.kind !== kind || directory.status !== 'unsafe') continue;
      findings.push({
        checkId: `posture.${kind}-directory-unsafe`,
        severity: 'error',
        title: `${kind[0]?.toUpperCase()}${kind.slice(1)} directory is unsafe`,
        detail: `The ${kind} directory ${describeDirectoryIssues(directory.issues)}.`,
        fixHint:
          'Ensure this is a real directory owned by the current user with no group or other write access, then rerun doctor.',
        ...(directory.path ? { path: directory.path } : {}),
      });
    }
  }
  const ids = [...report.effectiveSafety.weakenedRuleOverrides].sort();
  if (ids.length > 0) {
    findings.push({
      checkId: 'posture.rule-overrides-weaken-preset',
      severity: 'warning',
      title: 'Rule overrides weaken the selected preset',
      detail: `Explicit overrides disable rules the resolved preset would enable: ${ids.join(', ')}.`,
      fixHint: `Remove these \`off\` overrides or set them to \`on\`: ${ids.join(', ')}.`,
    });
  }
  return findings.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
}
