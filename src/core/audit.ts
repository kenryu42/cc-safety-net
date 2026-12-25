import type { AnalysisErrorCode } from './budget';
import type { BlockIntent } from './decision';
import type { EffectiveSafetyLevel } from './policy/types';

export type AuditFailureStage =
  | 'policy-protection'
  | 'config-load'
  | 'secret-protection'
  | 'non-command'
  | 'command-validation'
  | 'command-analysis';

export type AuditErrorCode = AnalysisErrorCode | 'unparseable-command' | 'unexpected-error';

export interface AuditLogMetadata {
  decision?: 'allow' | 'deny';
  agent?: string;
  shape?: string;
  level?: EffectiveSafetyLevel;
  configFallback?: true;
  toolName?: string;
  ruleId?: string;
  intent?: BlockIntent;
  failureStage?: AuditFailureStage;
  errorCode?: AuditErrorCode;
}

export interface AuditLogEntry extends AuditLogMetadata {
  ts: string;
  id?: string;
  v?: string;
  sessionId?: string;
  command: string;
  segment: string;
  truncated?: boolean;
  reason: string;
  cwd?: string | null;
}
