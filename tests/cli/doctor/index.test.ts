import { afterEach, describe, expect, test } from 'bun:test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { encodeCwdForLogDirname, getAuditLogsDir } from '@/audit/writer';
import { runDoctor } from '@/cli/doctor/index';
import { installCursor } from '@/hosts/cursor/install';
import type { DoctorReport } from '@/hosts/doctor-types';
import {
  type CliOutcome,
  type CliRow,
  type CliSide,
  runCliCommand,
  runCliDifferential,
  seedFiles,
} from '../../helpers/cli-differential';
import { json } from '../../helpers/cli-fixtures';
import { createFakeBin, type FakeScriptEntry } from '../../helpers/fake-bin';
import { foldWindowsPosture, normalizeDoctorJson } from '../../helpers/doctor-json';
import { environmentFor, removeTempRoots } from '../../helpers/temp-home';

afterEach(removeTempRoots);

const vibeHook = '[[hooks]]\nname = "cc-safety-net"\ntype = "pre_tool"\n';
const managedVibeHook = `${vibeHook}command = "npx -y cc-safety-net hook --mistral-vibe"\n`;

function doctorVibeHook(project: string | { symlink: string }) {
  const result = runCliDifferential({
    args: ['doctor', '--json', '--skip-update-check'],
    seed: (side) =>
      seedFiles(side, {
        'home/.vibe/hooks.toml': `${managedVibeHook}strict = true\n`,
        'project/.vibe/hooks.toml': project,
        'project/.vibe/shared.toml': managedVibeHook,
      }),
  });
  const report = JSON.parse(result.stdout) as DoctorReport;
  return report.hooks.find((hook) => hook.platform === 'mistral-vibe');
}

test.each([`${vibeHook}command = "true"\n`, managedVibeHook])(
  'Mistral Vibe reports a project hook that can shadow the user command or strict policy %#',
  (project) => {
    expect(doctorVibeHook(project)).toMatchObject({
      configured: true,
      errors: [expect.stringMatching(/project.*shadow.*trusted/i)],
    });
  },
);

test.each([`${vibeHook}command = """true"""\n`, { symlink: 'shared.toml' }])(
  'Mistral Vibe warns about possible shadowing when project hooks cannot be inspected %#',
  (project) => {
    expect(doctorVibeHook(project)).toMatchObject({
      configured: true,
      errors: [expect.stringMatching(/inspect.*project.*may shadow.*trusted/i)],
    });
  },
);

test('Mistral Vibe ignores unrelated project hooks', () => {
  const hook = doctorVibeHook('[[hooks]]\nname = "log"\ntype = "pre_tool"\ncommand = "logger"\n');
  expect(hook?.configured).toBe(true);
  expect(hook?.errors).toBeUndefined();
});

async function runDoctorJson(slug: string, row: Omit<CliRow, 'args'>) {
  const result = await runCliCommand(
    {
      args: ['doctor', '--json', '--skip-update-check'],
      ...row,
    },
    (environment) => runDoctor(environment, { json: true, skipUpdateCheck: true }),
  );
  const outcome = { ...result, stdout: foldWindowsPosture(result.stdout) };
  expect(normalizeDoctorJson(outcome.stdout)).toMatchSnapshot(slug);
  return { outcome, report: JSON.parse(outcome.stdout) as DoctorReport };
}

async function doctorOpenCodeV2Hook(seed: (side: CliSide) => readonly FakeScriptEntry[]) {
  const result = await runCliCommand(
    {
      args: ['doctor', '--json', '--skip-update-check'],
      seed: (side) => {
        createFakeBin(side.root, [
          { command: 'opencode', args: ['--version'], stdout: '2.0.19\n' },
          ...seed(side),
        ]);
        seedFiles(side, {
          'home/.config/opencode/opencode.json': '{"plugins":["cc-safety-net@latest"]}',
        });
      },
    },
    (environment) => runDoctor(environment, { json: true, skipUpdateCheck: true }),
  );
  return (JSON.parse(result.stdout) as DoctorReport).hooks.find(
    (hook) => hook.platform === 'opencode',
  );
}

const mkdirPrivate = (path: string) => mkdirSync(path, { recursive: true, mode: 0o700 });

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

type AuditFixtureEntry = Record<string, unknown>;

const RECORDED_CWD = '/home/agent/project';

function seedAuditLog(side: CliSide, session: string, entries: readonly AuditFixtureEntry[]): void {
  const logsDir = getAuditLogsDir(environmentFor(side.home, side.env));
  if (!logsDir) throw new Error('the isolated environment resolved no audit logs directory');
  const newest = String(entries[0]?.ts);
  const file = join(
    logsDir,
    encodeCwdForLogDirname(RECORDED_CWD),
    newest.slice(0, 7),
    `${newest.slice(0, 10)}-${session}.jsonl`,
  );
  mkdirPrivate(dirname(file));
  writeFileSync(file, entries.map((entry) => `${JSON.stringify(entry)}\n`).join(''));
}

function auditFixture(session: string) {
  const now = Date.now();
  const at = (ago: number) => new Date(now - ago).toISOString();
  const entry = (ago: number, id: string, fields: AuditFixtureEntry) => ({
    ts: at(ago),
    id,
    v: 'dev',
    sessionId: session,
    decision: 'deny',
    agent: 'claude-code',
    cwd: RECORDED_CWD,
    ...fields,
  });
  return [
    entry(HOUR, 'a1b2c3d4e5f60001', {
      decision: 'allow',
      command: 'git status',
      segment: 'git status',
      reason: '',
    }),
    entry(3 * HOUR + 30 * 60 * 1000, 'a1b2c3d4e5f60002', {
      ruleId: 'git.reset-hard',
      command: 'git reset --hard',
      segment: 'git reset --hard',
      reason: 'Discards uncommitted work irreversibly.',
    }),
    entry(DAY + 12 * HOUR, 'a1b2c3d4e5f60003', {
      ruleId: 'rm.recursive-force',
      command: 'rm -rf build',
      segment: 'rm -rf build',
      reason: 'Recursive force delete.',
    }),
    entry(2 * DAY + 12 * HOUR, 'a1b2c3d4e5f60004', {
      ruleId: 'git.clean-force',
      command: 'git clean -fd',
      segment: 'git clean -fd',
      reason: 'Removes untracked files.',
    }),
  ];
}

describe('doctor --json', () => {
  test('a fresh home reports no configured integration and exits 1', async () => {
    const { outcome, report } = await runDoctorJson('fresh', {});
    expect(outcome.exitCode).toBe(1);
    expect(report.findings.map((finding) => finding.checkId)).toEqual([
      'integration.none-configured',
    ]);
    expect(report.engineSelfTest.passed).toBe(3);
    expect(
      report.environment.find((variable) => variable.name === 'CC_SAFETY_NET_PROJECT_TIGHTEN_ONLY'),
    ).toMatchObject({ isSet: false, defaultBehavior: 'off' });
  }, 120_000);

  test('an installed Cursor hook clears the none-configured finding', async () => {
    const { outcome, report } = await runDoctorJson('cursor', {
      seed: (side) => {
        installCursor(environmentFor(side.home, side.env));
      },
    });
    expect(outcome.exitCode).toBe(0);
    expect(report.findings).toEqual([]);
    expect(report.hooks.filter((hook) => hook.configured).map((hook) => hook.platform)).toEqual([
      'cursor',
    ]);
  }, 120_000);

  test('an OpenCode v2 entry outside OPENCODE_CONFIG_DIR is not reported configured', async () => {
    const hook = await doctorOpenCodeV2Hook((side) => {
      side.env.OPENCODE_CONFIG_DIR = join(side.home, 'native-config');
      return [];
    });
    expect(hook?.configured).toBe(false);
  }, 120_000);

  test('an OpenCode v2 plugin the host reports failed is detected but not configured', async () => {
    const hook = await doctorOpenCodeV2Hook((side) => [
      {
        command: 'opencode',
        args: ['api', 'plugin.list'],
        stdout: JSON.stringify({
          location: { directory: side.home },
          data: [
            {
              id: 'cc-safety-net',
              source: { type: 'package', target: 'cc-safety-net@latest', version: '1.0.0' },
              features: { server: true },
              state: { status: 'failed', error: 'Error: invalid shell option' },
            },
          ],
        }),
      },
    ]);
    expect(hook).toMatchObject({
      detected: true,
      configured: false,
      errors: ['OpenCode reports cc-safety-net failed: Error: invalid shell option'],
    });
  }, 120_000);

  test('an OpenCode v2 without a cc-safety-net entry is never asked for its plugin inventory', async () => {
    const opencode = { readLog: (): string[] => [] };
    await runCliCommand(
      {
        args: ['doctor', '--json', '--skip-update-check'],
        seed: (side) => {
          opencode.readLog = createFakeBin(side.root, [
            { command: 'opencode', args: ['--version'], stdout: '2.0.19\n' },
          ]).readLog;
          seedFiles(side, {
            'home/.config/opencode/opencode.json': '{"plugins":["other@latest"]}',
          });
        },
      },
      (environment) => runDoctor(environment, { json: true, skipUpdateCheck: true }),
    );
    expect(opencode.readLog().filter((line) => line.startsWith('opencode '))).toEqual([
      `opencode --version\t${join('<root>', 'project')}`,
    ]);
  }, 120_000);

  test('both scopes report their own invalid rule config', async () => {
    const { report } = await runDoctorJson('invalid-configs', {
      seed: (side) => {
        mkdirPrivate(join(side.home, '.cc-safety-net', 'rules'));
        writeFileSync(
          join(side.home, '.cc-safety-net', 'rules', 'rule.json'),
          json({ version: 2 }),
        );
        seedFiles(side, { 'project/.cc-safety-net/rules/rule.json': 'not json' });
      },
    });
    expect(report.findings.map((finding) => finding.checkId)).toEqual([
      'integration.none-configured',
      'config.user-invalid',
      'config.project-invalid',
      'config.runtime-degraded',
    ]);
    expect(report.userConfig.valid).toBe(false);
    expect(report.projectConfig.valid).toBe(false);
  }, 120_000);

  test('a v2 lock and cache are reported once, naming both scopes', async () => {
    const { report } = await runDoctorJson('v2-leftovers', {
      seed: (side) => {
        mkdirPrivate(join(side.home, '.cc-safety-net', 'cache'));
        seedFiles(side, { 'project/.cc-safety-net/rules/rule.lock': '{}\n' });
      },
    });
    expect(report.v2Leftovers).toEqual([
      posix.join('<root>', 'project/.cc-safety-net/rules/rule.lock'),
      posix.join('<root>', 'home/.cc-safety-net/cache'),
    ]);
    const leftovers = report.findings.filter(
      (finding) => finding.checkId === 'config.v2-leftovers',
    );
    expect(leftovers).toHaveLength(1);
    expect(leftovers[0]?.severity).toBe('info');
    expect(leftovers[0]?.detail).toContain(
      posix.join('<root>', 'project/.cc-safety-net/rules/rule.lock'),
    );
    expect(leftovers[0]?.detail).toContain(posix.join('<root>', 'home/.cc-safety-net/cache'));
  }, 120_000);

  test('legacy inline rule configs are reported once as ignored, naming both scopes', async () => {
    const { report } = await runDoctorJson('legacy-configs', {
      seed: (side) => {
        seedFiles(side, {
          'home/.cc-safety-net/config.json': json({ version: 1, rules: [] }),
          'project/.safety-net.json': json({ version: 1, rules: [] }),
        });
      },
    });
    expect(report.legacyConfigs).toEqual([
      posix.join('<root>', 'project/.safety-net.json'),
      posix.join('<root>', 'home/.cc-safety-net/config.json'),
    ]);
    const legacy = report.findings.filter((finding) => finding.checkId === 'config.legacy-ignored');
    expect(legacy).toHaveLength(1);
    expect(legacy[0]?.severity).toBe('warning');
    expect(legacy[0]?.detail).toContain(posix.join('<root>', 'project/.safety-net.json'));
    expect(legacy[0]?.detail).toContain(posix.join('<root>', 'home/.cc-safety-net/config.json'));
    expect(legacy[0]?.fixHint).toContain('cc-safety-net rule migrate');
  }, 120_000);

  test('a regular file where the config directory belongs is an unsafe posture', async () => {
    const { report } = await runDoctorJson('unsafe-posture', {
      seed: (side) => {
        mkdirPrivate(join(side.home, '.cc-safety-net'));
        writeFileSync(join(side.home, '.cc-safety-net', 'rules'), 'not a directory\n');
      },
    });
    expect(report.posture.directories.filter((directory) => directory.status === 'unsafe')).toEqual(
      [
        {
          kind: 'config',
          path: posix.join('<root>', 'home/.cc-safety-net/rules'),
          status: 'unsafe',
          issues: ['not-directory'],
        },
      ],
    );
    expect(report.findings.map((finding) => finding.checkId)).toContain(
      'posture.config-directory-unsafe',
    );
  }, 120_000);

  test('a seeded audit tree is summarised over the denials alone', async () => {
    const entries = auditFixture('sess1');
    const { report } = await runDoctorJson('audit-entries', {
      seed: (side) => seedAuditLog(side, 'sess1', entries),
    });
    expect(report.activity.totalBlocked).toBe(3);
    expect(report.activity.sessionCount).toBe(1);
    expect(report.activity.unreadable).toBe(0);
    expect(report.activity.recentEntries.map((recent) => recent.command)).toEqual([
      'git reset --hard',
      'rm -rf build',
      'git clean -fd',
    ]);
  }, 120_000);

  test('an invalid audit scope and a legacy flag are both reported', async () => {
    const { report } = await runDoctorJson('env-flags', {
      env: { CC_SAFETY_NET_AUDIT_SCOPE: 'bogus', SAFETY_NET_STRICT: '1' },
    });
    expect(report.findings.map((finding) => finding.checkId)).toContain(
      'environment.audit-scope-invalid',
    );
    expect(
      report.environment.find((variable) => variable.name === 'CC_SAFETY_NET_STRICT'),
    ).toMatchObject({ isSet: true, legacyName: 'SAFETY_NET_STRICT', legacyIsSet: true });
  }, 120_000);
});

const foldTableWidths = (outcome: CliOutcome): CliOutcome => ({
  ...outcome,
  stdout: outcome.stdout.replace(/─+/g, '─').replace(/ +│/g, ' │'),
});

describe('doctor rendered', () => {
  test('a fresh home renders the self-test and the single error finding', async () => {
    const outcome = foldTableWidths(
      runCliDifferential({ args: ['doctor', '--skip-update-check'] }),
    );
    expect(outcome.exitCode).toBe(1);
    expect(outcome.stdout).toContain('Guard Engine Verification');
    expect(outcome.stdout).toContain('3/3 passed');
    expect(outcome.stdout).toContain('1 finding: 1 error.');
  }, 120_000);

  test('a seeded audit tree renders its activity header', async () => {
    const entries = auditFixture('sess1');
    const outcome = foldTableWidths(
      runCliDifferential({
        args: ['doctor', '--skip-update-check'],
        seed: (side) => seedAuditLog(side, 'sess1', entries),
      }),
    );
    expect(outcome.stdout).toContain('Recent Activity · last 7 days (3 blocked / 1 sessions)');
    expect(outcome.stdout).toContain('git reset --hard');
  }, 120_000);

  test('the legacy --doctor spelling reaches the same report', async () => {
    const outcome = foldTableWidths(
      runCliDifferential({ args: ['--doctor', '--skip-update-check'] }),
    );
    expect(outcome.exitCode).toBe(1);
    expect(outcome.stdout).toContain('Guard Engine Verification');
  }, 120_000);

  test('an unknown option is refused before anything is inspected', async () => {
    const outcome = runCliDifferential({ args: ['doctor', '--nope'] });
    expect(outcome.exitCode).toBe(1);
    expect(outcome.stdout).toBe('');
    expect(outcome.stderr).toBe('Unknown option for doctor: --nope\n');
  }, 60_000);
});
