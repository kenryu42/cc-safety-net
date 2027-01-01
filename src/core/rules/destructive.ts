import type { BlockIntent } from '@/core/decision';
import type { RuleActivationCapability } from '@/core/rules/types';

interface DestructiveCommandRuleMetadata {
  id: string;
  category: string;
  label: string;
  description: string;
  example: string;
  intent: BlockIntent;
  catastrophic?: true;
  activationCapability?: RuleActivationCapability;
}

function rulesInCategory<Id extends string>(
  category: string,
  rules: (Omit<DestructiveCommandRuleMetadata, 'category'> & { id: Id })[],
) {
  return rules.map(({ id, ...rule }) => ({ id, category, ...rule }));
}

const DESTRUCTIVE_COMMAND_RULE_DEFINITIONS = [
  ...rulesInCategory('Git', [
    {
      id: 'git.ssh-env',
      label: 'Git SSH environment override',
      description: 'Blocks Git network operations with SSH environment overrides.',
      example: 'GIT_SSH_COMMAND="./ssh-wrapper" git push',
      intent: 'manual_only',
    },
    {
      id: 'git.alias-config',
      label: 'Git command-line alias',
      description: 'Blocks command-line Git aliases that cannot be safely resolved.',
      example: "git -c alias.wipe='!rm -rf /' wipe",
      intent: 'manual_only',
    },
    {
      id: 'git.checkout-force',
      label: 'Git checkout force',
      description: 'Blocks forced checkout operations that discard local changes.',
      example: 'git checkout --force main',
      intent: 'use_alternative',
    },
    {
      id: 'git.checkout-double-dash',
      label: 'Git checkout path restore',
      description: 'Blocks checkout path restores, with or without --.',
      example: 'git checkout -- src/app.ts',
      intent: 'use_alternative',
    },
    {
      id: 'git.checkout-ref-path',
      label: 'Git checkout ref and path',
      description: 'Blocks checkout forms that mix a ref and path restore.',
      example: 'git checkout HEAD -- src/app.ts',
      intent: 'use_alternative',
    },
    {
      id: 'git.checkout-pathspec-from-file',
      label: 'Git checkout pathspec file',
      description: 'Blocks checkout pathspec loading from a file.',
      example: 'git checkout --pathspec-from-file=paths.txt',
      intent: 'use_alternative',
    },
    {
      id: 'git.checkout-ambiguous',
      label: 'Git checkout ambiguous targets',
      description: 'Blocks ambiguous checkout arguments that may restore paths.',
      example: 'git checkout main src/app.ts',
      intent: 'use_alternative',
    },
    {
      id: 'git.switch-discard-changes',
      label: 'Git switch discard changes',
      description: 'Blocks branch switches that explicitly discard local changes.',
      example: 'git switch --discard-changes main',
      intent: 'use_alternative',
    },
    {
      id: 'git.switch-force',
      label: 'Git switch force',
      description: 'Blocks forced branch switches.',
      example: 'git switch --force main',
      intent: 'use_alternative',
    },
    {
      id: 'git.restore-worktree',
      label: 'Git restore worktree',
      description: 'Blocks worktree restore operations.',
      example: 'git restore --worktree src/app.ts',
      intent: 'use_alternative',
    },
    {
      id: 'git.restore-unstaged',
      label: 'Git restore unstaged',
      description: 'Blocks unstaged restore operations.',
      example: 'git restore src/app.ts',
      intent: 'use_alternative',
    },
    {
      id: 'git.reset-hard',
      label: 'Git reset hard',
      description: 'Blocks hard resets.',
      example: 'git reset --hard',
      intent: 'use_alternative',
    },
    {
      id: 'git.reset-merge',
      label: 'Git reset merge',
      description: 'Blocks merge resets.',
      example: 'git reset --merge',
      intent: 'use_alternative',
    },
    {
      id: 'git.clean-force',
      label: 'Git clean force',
      description: 'Blocks forced clean operations.',
      example: 'git clean -fd',
      intent: 'use_alternative',
    },
    {
      id: 'git.rm-force',
      label: 'Git rm force',
      description: 'Blocks forced removal of tracked files from the working tree.',
      example: 'git rm -rf .',
      intent: 'use_alternative',
    },
    {
      id: 'git.push-force',
      label: 'Git push force',
      description: 'Blocks force pushes.',
      example: 'git push --force origin main',
      intent: 'use_alternative',
    },
    {
      id: 'git.push-delete',
      label: 'Git push delete',
      description: 'Blocks remote ref deletion through push.',
      example: 'git push --delete origin old-branch',
      intent: 'manual_only',
    },
    {
      id: 'git.push-mirror',
      label: 'Git push mirror',
      description: 'Blocks mirror pushes that can force-update or delete remote refs.',
      example: 'git push --mirror origin',
      intent: 'manual_only',
    },
    {
      id: 'git.branch-force-delete',
      label: 'Git branch force delete',
      description: 'Blocks forced branch deletion.',
      example: 'git branch -D old-branch',
      intent: 'use_alternative',
    },
    {
      id: 'git.rebase-abort',
      label: 'Git rebase abort',
      description: 'Blocks rebase abort operations.',
      example: 'git rebase --abort',
      intent: 'use_alternative',
    },
    {
      id: 'git.merge-abort',
      label: 'Git merge abort',
      description: 'Blocks merge abort operations.',
      example: 'git merge --abort',
      intent: 'use_alternative',
    },
    {
      id: 'git.tag-delete',
      label: 'Git tag delete',
      description: 'Blocks tag deletion.',
      example: 'git tag --delete v1.0.0',
      intent: 'manual_only',
    },
    {
      id: 'git.reflog-delete',
      label: 'Git reflog delete',
      description: 'Blocks reflog deletion.',
      example: 'git reflog delete HEAD@{1}',
      intent: 'manual_only',
    },
    {
      id: 'git.stash-drop',
      label: 'Git stash drop',
      description: 'Blocks dropping stash entries.',
      example: 'git stash drop stash@{0}',
      intent: 'use_alternative',
    },
    {
      id: 'git.stash-clear',
      label: 'Git stash clear',
      description: 'Blocks clearing all stash entries.',
      example: 'git stash clear',
      intent: 'manual_only',
    },
    {
      id: 'git.worktree-remove-force',
      label: 'Git worktree force remove',
      description: 'Blocks forced worktree removal.',
      example: 'git worktree remove --force ../feature',
      intent: 'use_alternative',
    },
  ]),
  ...rulesInCategory('Filesystem', [
    {
      id: 'rm.recursive-force-root-or-home',
      label: 'rm -rf root or home',
      description: 'Blocks recursive forced removal of root or home paths.',
      example: 'rm -rf /',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'rm.git-metadata',
      label: 'rm Git metadata',
      description: 'Blocks removal of protected Git metadata and hooks.',
      example: 'rm -rf .git',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'rm.recursive-force-dynamic-target',
      label: 'rm -rf dynamic target',
      description: 'Blocks recursive forced removal with dynamic targets in strict mode.',
      example: 'rm -rf "$target"',
      intent: 'scope_down',
      activationCapability: 'fail_closed',
    },
    {
      id: 'rm.recursive-force-home-cwd',
      label: 'rm -rf from home cwd',
      description: 'Blocks recursive forced removal while working in home.',
      example: 'cd "$HOME" && rm -rf build',
      intent: 'scope_down',
    },
    {
      id: 'rm.recursive-force-cwd-self',
      label: 'rm -rf current directory',
      description: 'Blocks recursive forced removal of the current directory.',
      example: 'rm -rf .',
      intent: 'scope_down',
    },
    {
      id: 'rm.recursive-force-outside-cwd',
      label: 'rm -rf outside cwd',
      description: 'Blocks recursive forced removal outside the original cwd.',
      example: 'rm -rf ../outside',
      intent: 'scope_down',
    },
    {
      id: 'rm.recursive-force-paranoid',
      label: 'rm -rf paranoid mode',
      description: 'Blocks non-temp recursive forced removal when paranoid rm is enabled.',
      example: 'rm -rf ./cache',
      intent: 'scope_down',
      activationCapability: 'paranoid_rm',
    },
  ]),
  ...rulesInCategory('PowerShell', [
    {
      id: 'powershell.remove-item-root-or-home',
      label: 'Remove-Item root or home',
      description: 'Blocks PowerShell Remove-Item targeting root or home paths.',
      example: 'Remove-Item C:\\',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'powershell.remove-item-recursive-force-root-or-home',
      label: 'Remove-Item recursive force root or home',
      description: 'Blocks recursive forced PowerShell removal of root or home paths.',
      example: 'Remove-Item C:\\ -Recurse -Force',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'powershell.remove-item-git-metadata',
      label: 'Remove-Item Git metadata',
      description: 'Blocks PowerShell removal of protected Git metadata and hooks.',
      example: 'Remove-Item .git -Recurse -Force',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'powershell.remove-item-recursive-force-dynamic-target',
      label: 'Remove-Item recursive force dynamic target',
      description:
        'Blocks recursive forced PowerShell removal with dynamic targets in strict mode.',
      example: 'Remove-Item $target -Recurse -Force',
      intent: 'scope_down',
      activationCapability: 'fail_closed',
    },
    {
      id: 'powershell.remove-item-recursive-force-home-cwd',
      label: 'Remove-Item recursive force from home cwd',
      description: 'Blocks recursive forced PowerShell removal while working in home.',
      example: 'Set-Location $HOME; Remove-Item ./build -Recurse -Force',
      intent: 'scope_down',
    },
    {
      id: 'powershell.remove-item-recursive-force-cwd-self',
      label: 'Remove-Item recursive force current directory',
      description: 'Blocks recursive forced PowerShell removal of the current directory.',
      example: 'Remove-Item . -Recurse -Force',
      intent: 'scope_down',
    },
    {
      id: 'powershell.remove-item-recursive-force-outside-cwd',
      label: 'Remove-Item recursive force outside cwd',
      description: 'Blocks recursive forced PowerShell removal outside the original cwd.',
      example: 'Remove-Item ../outside -Recurse -Force',
      intent: 'scope_down',
    },
    {
      id: 'powershell.remove-item-recursive-force-paranoid',
      label: 'Remove-Item recursive force paranoid mode',
      description:
        'Blocks non-temp recursive forced PowerShell removal when paranoid rm is enabled.',
      example: 'Remove-Item ./cache -Recurse -Force',
      intent: 'scope_down',
      activationCapability: 'paranoid_rm',
    },
    {
      id: 'powershell.remove-item-pipeline-dynamic-target',
      label: 'Remove-Item pipeline dynamic target',
      description: 'Blocks PowerShell Remove-Item with unverifiable pipeline input in strict mode.',
      example: 'Get-ChildItem . -Recurse | Remove-Item -Force',
      intent: 'scope_down',
      activationCapability: 'fail_closed',
    },
    {
      id: 'powershell.nested-recursive-delete-unread',
      label: 'Nested PowerShell recursive delete not read',
      description:
        'Blocks a recursive delete handed to powershell or pwsh in any form other than literal -Command script words.',
      example: "pwsh -WorkingDirectory C:\\ -c 'Remove-Item -Recurse -Force *'",
      intent: 'hard_stop',
      catastrophic: true,
    },
  ]),
  ...rulesInCategory('Command Prompt', [
    {
      id: 'cmd.recursive-delete-root-or-home',
      label: 'cmd recursive delete root or home',
      description: 'Blocks cmd rmdir /s or del /s of root or home paths.',
      example: 'cmd /c rmdir /s /q C:\\',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'cmd.recursive-delete-escaped-quote',
      label: 'cmd recursive delete with escaped quotes',
      description:
        'Blocks cmd rmdir /s or del /s whose quoting can reach cmd as \\" and split the target down to the drive root.',
      example: 'cmd /c "rmdir /s /q \\"build output\\""',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'cmd.recursive-delete-git-metadata',
      label: 'cmd recursive delete Git metadata',
      description: 'Blocks cmd rmdir /s or del /s of protected Git metadata and hooks.',
      example: 'cmd /c rmdir /s /q .git',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'cmd.recursive-delete-dynamic-target',
      label: 'cmd recursive delete dynamic target',
      description:
        'Blocks cmd rmdir /s or del /s with wildcard or variable targets in strict mode.',
      example: 'cmd /c del /s /q *.log',
      intent: 'scope_down',
      activationCapability: 'fail_closed',
    },
    {
      id: 'cmd.recursive-delete-home-cwd',
      label: 'cmd recursive delete from home cwd',
      description: 'Blocks cmd rmdir /s or del /s while working in home.',
      example: 'Set-Location $HOME; cmd /c rmdir /s /q build',
      intent: 'scope_down',
    },
    {
      id: 'cmd.recursive-delete-cwd-self',
      label: 'cmd recursive delete current directory',
      description: 'Blocks cmd rmdir /s or del /s of the current directory.',
      example: 'cmd /c rmdir /s /q .',
      intent: 'scope_down',
    },
    {
      id: 'cmd.recursive-delete-outside-cwd',
      label: 'cmd recursive delete outside cwd',
      description: 'Blocks cmd rmdir /s or del /s outside the original cwd.',
      example: 'cmd /c rmdir /s /q ..\\outside',
      intent: 'scope_down',
    },
    {
      id: 'cmd.recursive-delete-paranoid',
      label: 'cmd recursive delete paranoid mode',
      description: 'Blocks non-temp cmd rmdir /s or del /s when paranoid rm is enabled.',
      example: 'cmd /c rmdir /s /q build',
      intent: 'scope_down',
      activationCapability: 'paranoid_rm',
    },
  ]),
  ...rulesInCategory('Filesystem', [
    {
      id: 'find.delete',
      label: 'find delete',
      description: 'Blocks unsafe find -delete operations.',
      example: 'find . -delete',
      intent: 'scope_down',
    },
    {
      id: 'find.delete-git-metadata',
      label: 'find delete Git metadata',
      description: 'Blocks find -delete operations selecting protected Git metadata and hooks.',
      example: 'find .git -delete',
      intent: 'hard_stop',
      catastrophic: true,
    },
    {
      id: 'find.exec-rm-recursive-force',
      label: 'find exec rm -rf',
      description: 'Blocks find -exec rm -rf operations.',
      example: 'find . -exec rm -rf {} +',
      intent: 'scope_down',
    },
    {
      id: 'rsync.delete',
      label: 'rsync delete',
      description:
        'Blocks rsync delete modes whose destination is outside the cwd, a temp root, or a variable.',
      example: 'rsync -a --delete "$SRC/" "$DST/"',
      intent: 'scope_down',
    },
    {
      id: 'dd.device-write',
      label: 'dd device write',
      description:
        'Blocks dd writing to a /dev device other than /dev/null, /dev/zero, or /dev/full.',
      example: 'dd if=/dev/zero of=/dev/sda',
      intent: 'manual_only',
    },
    {
      id: 'mkfs.device',
      label: 'Filesystem format on a device',
      description: 'Blocks mkfs, mke2fs, and newfs formatting a /dev device.',
      example: 'mkfs.ext4 /dev/sda1',
      intent: 'manual_only',
    },
    {
      id: 'disk.erase',
      label: 'Disk erase or repartition',
      description:
        'Blocks diskutil erase and partition verbs, wipefs -a/-o, sgdisk writes, and parted label or partition edits on a /dev device.',
      example: 'diskutil eraseDisk APFS Untitled disk4',
      intent: 'manual_only',
    },
    {
      id: 'shred.target',
      label: 'shred target',
      description: 'Blocks shred against any target, including shred --help and shred --version.',
      example: 'shred -u secret.txt',
      intent: 'use_alternative',
    },
    {
      id: 'redirect.block-device',
      label: 'Redirect onto a disk device',
      description: 'Blocks output redirects whose literal target is a disk device path under /dev.',
      example: 'cat disk.img > /dev/sda',
      intent: 'manual_only',
    },
  ]),
  ...rulesInCategory('Network', [
    {
      id: 'network.cloud-metadata',
      label: 'Cloud metadata endpoint',
      description:
        'Blocks HTTP clients, raw socket tools, and code interpreters naming a cloud metadata host (169.254.169.254, fd00:ec2::254, 169.254.170.2, 169.254.170.23, fd00:ec2::23, metadata.google.internal, metadata.goog, 100.100.100.200).',
      example: 'curl http://169.254.169.254/latest/meta-data/iam/security-credentials/',
      intent: 'manual_only',
    },
    {
      id: 'network.upload-remote',
      label: 'Data upload to a remote host',
      description:
        'Blocks curl and wget requests that send a body or upload a file in strict mode unless every URL is loopback (localhost, *.localhost, 127.0.0.0/8, 0.0.0.0, [::1]).',
      example: 'curl -T backup.tar https://uploads.example.com/',
      intent: 'manual_only',
      activationCapability: 'fail_closed',
    },
  ]),
  ...rulesInCategory('Execution', [
    {
      id: 'unshare.user-namespace',
      label: 'unshare user namespace',
      description:
        'Blocks unshare creating a user namespace: -U/--user, -r/--map-root-user, -c/--map-current-user, --map-user(s), --map-group(s), or --map-auto.',
      example: 'unshare -r id',
      intent: 'manual_only',
    },
    {
      id: 'pkill.option-after-pattern',
      label: 'pkill option after the pattern',
      description:
        'Blocks pkill with an option written after the pattern: macOS and BSD pkill read it as another pattern and kill every process matching either.',
      example: 'pkill -f node -x',
      intent: 'use_alternative',
    },
    {
      id: 'interpreter.dangerous-command',
      label: 'Interpreter dangerous command',
      description: 'Blocks interpreter one-liners containing dangerous commands.',
      example: `python -c "import os; os.system('rm -rf /')"`,
      intent: 'use_alternative',
    },
    {
      id: 'interpreter.one-liner-paranoid',
      label: 'Interpreter one-liner paranoid mode',
      description: 'Blocks interpreter one-liners when paranoid interpreters is enabled.',
      example: 'python -c "print(1)"',
      intent: 'use_alternative',
      activationCapability: 'paranoid_interpreters',
    },
    {
      id: 'awk.system-dynamic',
      label: 'Awk dynamic system call',
      description: 'Blocks awk system calls that cannot be safely analyzed.',
      example: "awk '{ system($0) }'",
      intent: 'stop_and_explain',
    },
    {
      id: 'xargs.rm-recursive-force-dynamic',
      label: 'xargs dynamic rm -rf',
      description: 'Blocks xargs rm -rf with dynamic input.',
      example: 'printf / | xargs rm -rf',
      intent: 'scope_down',
    },
    {
      id: 'xargs.shell-dynamic',
      label: 'xargs dynamic shell',
      description: 'Blocks xargs shell execution with dynamic input.',
      example: 'xargs r$(printf m) -rf',
      intent: 'scope_down',
    },
    {
      id: 'parallel.rm-recursive-force-dynamic',
      label: 'parallel dynamic rm -rf',
      description: 'Blocks parallel rm -rf with dynamic input.',
      example: 'printf / | parallel rm -rf',
      intent: 'scope_down',
    },
    {
      id: 'parallel.shell-dynamic',
      label: 'parallel dynamic shell',
      description: 'Blocks parallel shell execution with dynamic input.',
      example: 'parallel r$(printf m) -rf ::: child',
      intent: 'scope_down',
    },
    {
      id: 'parallel.command-stream-dynamic',
      label: 'parallel dynamic command stream',
      description: 'Blocks parallel command streams from dynamic input.',
      example: 'parallel --dry-run',
      intent: 'scope_down',
    },
    {
      id: 'shell.dynamic-structure',
      label: 'Dynamic command structure',
      description:
        'Blocks guarded subcommands and options assembled from substitution output in strict mode.',
      example: 'git reset $(printf --hard)',
      intent: 'stop_and_explain',
      activationCapability: 'fail_closed',
    },
    {
      id: 'shell.dynamic-executable',
      label: 'Dynamic executable name',
      description:
        'Blocks executable names assembled from command substitution output in strict mode.',
      example: '$(printf r)m -rf /',
      intent: 'manual_only',
      activationCapability: 'fail_closed',
    },
    {
      id: 'raw-text.dangerous-command',
      label: 'Raw text dangerous command',
      description: 'Blocks dangerous commands detected in raw command text.',
      example: "git reset --hard 'unterminated",
      intent: 'stop_and_explain',
    },
  ]),
] as const satisfies readonly DestructiveCommandRuleMetadata[];

export type DestructiveCommandRuleId = (typeof DESTRUCTIVE_COMMAND_RULE_DEFINITIONS)[number]['id'];

export const DESTRUCTIVE_COMMAND_RULE_ID_SET = new Set<string>(
  DESTRUCTIVE_COMMAND_RULE_DEFINITIONS.map((rule) => rule.id),
);

export const DESTRUCTIVE_COMMAND_RULE_METADATA: readonly DestructiveCommandRuleMetadata[] =
  DESTRUCTIVE_COMMAND_RULE_DEFINITIONS;

const DESTRUCTIVE_COMMAND_RULE_INTENTS = new Map(
  DESTRUCTIVE_COMMAND_RULE_METADATA.map((rule) => [rule.id, rule.intent]),
);

export function destructiveCommandMatch(id: DestructiveCommandRuleId, reason: string) {
  return {
    id,
    reason,
    intent: DESTRUCTIVE_COMMAND_RULE_INTENTS.get(id) ?? 'manual_only',
  };
}
