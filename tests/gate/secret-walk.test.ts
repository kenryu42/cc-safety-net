import { afterAll, expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { evaluateGuard, type GuardEvaluation } from '@/gate/pipeline';
import { bashCall } from '../helpers/gate-differential';
import { policySnapshot } from '../helpers/policy';
import { environmentFor } from '../helpers/temp-home';

const root = realpathSync(mkdtempSync(join(tmpdir(), 'secret-walk-')));
const home = join(root, 'home');
const project = join(home, 'project');
for (const dir of [join(home, '.ssh'), join(project, '.ssh'), join(root, 'tmp')]) {
  mkdirSync(dir, { recursive: true });
}
writeFileSync(join(home, '.ssh', 'config'), 'Host home\n');
writeFileSync(join(project, '.ssh', 'config'), 'Host project\n');
const environment = environmentFor(home, { HOME: home, TMPDIR: join(root, 'tmp') });

afterAll(() => {
  rmSync(root, { recursive: true, force: true });
});

const STANDARD = policySnapshot();
const SNAPSHOTS = [
  STANDARD,
  policySnapshot({ safety: { level: 'strict' } }),
  policySnapshot({ safety: { level: 'paranoid' } }),
];

type Expectation = 'allow' | { readonly ruleId: string; readonly segment: string };

const DENIED_HOME_SSH_CONFIG = { ruleId: 'secret.home.ssh', segment: '.ssh/config' } as const;

const fromProject = (name: string, command: string, expected: Expectation) =>
  ({ name, command, cwd: 'project', expected }) as const;

const ROWS: readonly {
  readonly name: string;
  readonly command: string;
  readonly cwd: 'home' | 'project';
  readonly expected: Expectation;
  readonly alsoAllows?: string;
}[] = [
  fromProject(
    'a cd into home makes a later relative read of the SSH config a denial',
    'cd ~ && cat .ssh/config',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'the cd operand itself is still the first candidate the matcher sees',
    'cd ~/.ssh && cat id_rsa',
    { ruleId: 'secret.home.ssh', segment: '~/.ssh' },
  ),
  {
    name: 'a subshell that changes directory leaves the parent reading its own directory',
    command: '(cd project && pwd) && cat .ssh/config',
    cwd: 'home',
    expected: DENIED_HOME_SSH_CONFIG,
  },
  {
    name: 'cd - returns to the directory the previous cd left',
    command: 'cd project && cd - && cat .ssh/config',
    cwd: 'home',
    expected: DENIED_HOME_SSH_CONFIG,
  },
  fromProject(
    'a cd into home inside a subshell does not follow the parent out of it',
    '(cd ~ && pwd) && cat .ssh/config',
    'allow',
  ),
  fromProject(
    'a cd inside a command substitution ends with the substitution',
    'x=$(cd ~; ls); cat .ssh/config',
    'allow',
  ),
  fromProject(
    'cd - after a cd into home returns to the directory the command started in',
    'cd ~ && cd - && cat .ssh/config',
    'allow',
  ),
  fromProject(
    'a cd inside a subshell group does not move the parent cwd',
    '(cd ~) && cat .ssh/config',
    'allow',
  ),
  fromProject(
    'a brace group runs in the current shell, so its cd counts',
    '{ cd ~; } && cat .ssh/config',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'a read inside the subshell that changed directory resolves against it',
    '(cd ~ && cat .ssh/config)',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'a nested subshell restores its immediate parent, not the outermost shell',
    '(cd ~ && (cd project; pwd) && cat .ssh/config)',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'two successive cd - swap twice and end where the first cd went',
    'cd ~ && cd - && cd - && cat .ssh/config',
    DENIED_HOME_SSH_CONFIG,
  ),
  {
    name: 'cd - with no previous directory leaves the cwd where the command started',
    command: 'cd - && cat .ssh/config',
    cwd: 'home',
    expected: DENIED_HOME_SSH_CONFIG,
  },
  fromProject(
    'cd - with no previous directory does not invent one either',
    'cd - && cat .ssh/config',
    'allow',
  ),
  fromProject(
    'a function body runs in the current shell, so its cd counts',
    'f() { cd ~; }; f; cat .ssh/config',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'a backtick substitution ends with its own directory change',
    'x=`cd ~; ls`; cat .ssh/config',
    'allow',
  ),
  fromProject(
    'a process substitution ends with its own directory change',
    'cat <(cd ~; ls) && cat .ssh/config',
    'allow',
  ),
  fromProject('pushd does not move the tracked cwd', 'pushd ~ && cat .ssh/config', 'allow'),
  fromProject(
    'a read before the cd resolves against the directory it actually runs in',
    'cat .ssh/config && cd ~',
    'allow',
  ),
  fromProject(
    'an assignment holding a directory moves the cwd when the cd dereferences it',
    'd=~; cd "$d" && cat .ssh/config',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'a cd to an unset variable leaves later relative operands unresolvable',
    'cd "$UNSET_DIR_XYZ" && cat .ssh/config',
    'allow',
  ),
  fromProject(
    'a cd to a command substitution leaves later relative operands unresolvable',
    'cd $(mktemp -d) && cat .ssh/config',
    'allow',
  ),
  fromProject(
    'an operand inside an interpreter body resolves against its segment cwd',
    "cd ~ && sh -c 'cat .ssh/config'",
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'a cd inside a shell interpreter body is walked',
    "sh -c 'cd ~ && cat .ssh/config'",
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'the producer of a pipe resolves against the tracked cwd',
    'cd ~ && cat .ssh/config | grep Host',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'a pipe is a boundary, not a scope: the cd before it still counts',
    'cd ~ | cat .ssh/config',
    DENIED_HOME_SSH_CONFIG,
  ),
  fromProject(
    'a write redirection target resolves against the tracked cwd',
    'cd ~ && cat > .ssh/config',
    DENIED_HOME_SSH_CONFIG,
  ),
  {
    name: 'the metadata-only relaxation covers a listing after a cd, not a read',
    command: 'cd ~ && cat .ssh/config && ls .ssh',
    cwd: 'project',
    expected: DENIED_HOME_SSH_CONFIG,
    alsoAllows: 'cd ~ && ls .ssh',
  },
  fromProject(
    'a cd to a directory that does not exist puts later operands under it',
    'cd /nonexistent-dir-zz && cat .ssh/config',
    'allow',
  ),
];

function evaluate(
  command: string,
  cwd: 'home' | 'project',
  snapshot: ReturnType<typeof policySnapshot>,
): GuardEvaluation {
  return evaluateGuard(bashCall(command, cwd === 'home' ? home : project), {
    environment,
    dependencies: { loadPolicySnapshot: () => snapshot, resolveGitMetadata: () => null },
  });
}

function decided(evaluation: GuardEvaluation) {
  const decision = evaluation.decision;
  if (decision.kind !== 'deny') return 'allow';
  return {
    stage: evaluation.stage,
    intent: decision.intent,
    ruleId: decision.ruleId,
    segment: decision.evidence?.segment,
  };
}

function expected(expectation: Expectation) {
  return expectation === 'allow'
    ? 'allow'
    : ({ stage: 'secret-protection', intent: 'hard_stop', ...expectation } as const);
}

for (const row of ROWS) {
  test(row.name, () => {
    for (const snapshot of SNAPSHOTS) {
      expect(decided(evaluate(row.command, row.cwd, snapshot)), row.command).toStrictEqual(
        expected(row.expected),
      );
    }
    if (row.alsoAllows !== undefined) {
      expect(decided(evaluate(row.alsoAllows, row.cwd, STANDARD)), row.alsoAllows).toBe('allow');
    }
  });
}
