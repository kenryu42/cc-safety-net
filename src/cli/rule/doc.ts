export const RULE_DOC = `# Custom Rules Reference

Agent reference for generating CC Safety Net rulebook configuration.

## Config Locations

| Scope | Config path | Rulebook path | Priority |
|-------|-------------|---------------|----------|
| User | \`~/.cc-safety-net/rules/rule.json\` | \`~/.cc-safety-net/rules/<rulebook-name>/rulebook.json\` | First |
| Project | \`.cc-safety-net/rules/rule.json\` | \`.cc-safety-net/rules/<rulebook-name>/rulebook.json\` | Second |
| GitHub source | Listed in a local \`rule.json\` | Vendored into the consumer's \`<rulebook-name>/rulebook.json\` by \`rule add\` | Source order |

Every rulebook is a live file: the runtime reads it on each tool call, so an edit applies to the next command with no publishing step.

User scope is evaluated before project scope; within a scope, sources apply in \`rules\` array order. A duplicate active rulebook name keeps the first claim and ignores the later rulebook with a warning, so a user-scoped name shadows a project-scoped one.

Use \`cc-safety-net rule init\` to create an inert local config. Use \`--global\` for user scope. Use \`cc-safety-net rule init --example\` to also create an inactive example rulebook. \`CC_SAFETY_NET_HOME\` overrides the \`~/.cc-safety-net\` user root.

Legacy inline \`.safety-net.json\` and \`~/.cc-safety-net/config.json\` files are not loaded at runtime. Convert them with \`cc-safety-net rule migrate\`.

## rule.json Schema

\`\`\`json
{
  "version": 1,
  "rules": ["project-rules", "owner/repo#main/team-rules"],
  "overrides": {
    "project-rules/block-docker-system-prune": {
      "reason": "Use targeted Docker cleanup commands."
    },
    "team-rules/block-npm-global": "off"
  },
  "transparent_wrappers": ["rtk"]
}
\`\`\`

- \`version\`: Required. Must be \`1\`.
- \`$schema\`: Optional. \`cc-safety-net rule verify\` inserts it into a valid \`rule.json\` that lacks it.
- \`rules\`: Optional array of rulebook source strings. Missing \`rules\` is treated as \`[]\`.
- \`overrides\`: Optional object keyed by \`<rulebook-name>/<rule-name>\`.
- \`overrides\` values are either \`"off"\` to disable a rule or an object with a required \`reason\` (replacement block reason) and an optional \`intent\` (one of \`hard_stop\`, \`use_alternative\`, \`scope_down\`, \`manual_only\`, \`stop_and_explain\`).
- A project override cannot target a user-scoped rule: only that override is ignored, the user rule keeps its configured state, and \`rule verify\` reports the diagnostic as a failure.
- \`transparent_wrappers\`: Optional array of command names that transparently execute a visible child command.
- \`caffeinate\`, \`exec\`, \`nice\`, \`nohup\`, \`setsid\`, \`stdbuf\`, \`time\`, and \`timeout\` are built-in transparent wrappers and need no configuration. Configure only other wrappers you intentionally trust, such as \`"rtk"\`.
- Use \`cc-safety-net rule wrapper add rtk\` to configure RTK without manually editing \`rule.json\`.
- \`command_tools\`: Optional array of shell tools that a plugin adds to an agent and that CC Safety Net does not know. Each entry is a tool name such as \`"ops_bash"\`, or \`{ "name": "ops_run_background", "cwd": "cwd" }\` when the tool takes its working directory in a named argument (otherwise \`workdir\`, \`cwd\`, or \`working_directory\` is read). Use \`{ "name": "phone_shell", "cwd": false }\` for a tool whose working directory is not on this machine, such as one that runs commands on a remote host: CC Safety Net reads no working-directory argument for it and checks its commands against the session directory. A call to a declared tool with a non-empty string \`command\` is analyzed like a built-in shell command. For an entry that names no \`command\` argument, a call with no \`command\` and a \`script_path\` is analyzed as \`bash <script_path>\`. Use \`{ "name": "ctx_execute", "command": "code" }\` for a tool that takes its command in another argument: that argument is read instead of \`command\`, as a string or as an array of strings, and each string of an array is analyzed as its own command. User and project lists merge; the user entry wins a name declared in both.
- Built-in file tools such as \`read\` are already analyzed and cannot be declared; \`rule verify\` reports one declared by hand. A shell tool name that another agent has built in, such as \`shell\`, can be declared: the declaration applies to an agent that does not already analyze that name. Hermes Agent and OpenClaw pass only their own tools to CC Safety Net, so a declaration has no effect there.
- Use \`cc-safety-net rule tool add ops_bash ops_run_background\` to declare tools in the user config, or add \`--project\` for the project config. Add \`--cwd-arg <name>\` to name the working-directory argument, or \`--no-cwd-arg\` to read none. Add \`--command-arg <name>\` to name the argument that holds the command.

## Rulebook Sources

- Local sources are bare rulebook names such as \`project-rules\`; the rulebook file is \`.cc-safety-net/rules/project-rules/rulebook.json\`.
- Run \`cc-safety-net rule add owner/repo\` to add every rulebook currently present on the repository's default branch.
- Use \`--only\` to select one or more rulebooks while preserving their order: \`cc-safety-net rule add owner/repo --only aws gcloud\`.
- Use \`--ref\` to select a branch, tag, or commit instead of the default branch: \`cc-safety-net rule add owner/repo --ref v2 --only aws\`.
- GitHub sources are stored in canonical form as \`owner/repo#ref/<rulebook-name>\`. That form remains valid in \`rule.json\` and as direct CLI input.
- GitHub refs may contain \`/\`-separated path segments, such as \`feature/rulebook-v2\`.
- The GitHub source name, the repository directory name, and the rulebook \`name\` must match exactly.
- Rulebook source strings must be unique in a config.

## rulebook.json Schema

\`\`\`json
{
  "rulebook_version": 1,
  "name": "project-rules",
  "version": "1.0.0",
  "description": "Project-specific CC Safety Net rules.",
  "author": "project",
  "allowed_commands": ["docker"],
  "rules": [
    {
      "name": "block-docker-system-prune",
      "command": "docker",
      "subcommand": "system",
      "block_args": ["prune"],
      "reason": "Use targeted cleanup instead."
    }
  ],
  "tests": [
    {
      "command": "docker system prune",
      "expect": "blocked",
      "rule": "block-docker-system-prune"
    },
    {
      "command": "docker ps",
      "expect": "allowed"
    }
  ]
}
\`\`\`

### Rulebook Fields

| Field | Required | Constraints |
|-------|----------|-------------|
| \`rulebook_version\` | Yes | Must be \`1\` or \`2\` |
| \`name\` | Yes | \`^[a-zA-Z][a-zA-Z0-9_-]{0,63}$\` |
| \`version\` | Yes | Non-empty string |
| \`description\` | No | Free text; not type-checked at runtime |
| \`author\` | No | Free text; not type-checked at runtime |
| \`allowed_commands\` | Yes | Unique command names matching \`^[a-zA-Z][a-zA-Z0-9_-]*$\` |
| \`rules\` | Yes | Array of rule objects |
| \`options_with_values\` | No | \`rulebook_version\` 2 only. Object keyed by a rule's \`command\`; each value is a non-empty array of unique options that start with \`-\` |
| \`tests\` | No | Array of fixtures |

### Rule Fields

| Field | Required | Constraints |
|-------|----------|-------------|
| \`name\` | Yes | Unique within the rulebook (case-insensitive); same pattern as rulebook \`name\` |
| \`command\` | Yes | Must be listed in \`allowed_commands\`; basename only, not path |
| \`subcommand\` | No | Same pattern as \`command\`; omit to match any subcommand |
| \`intent\` | No | One of \`hard_stop\`, \`use_alternative\`, \`scope_down\`, \`manual_only\`, \`stop_and_explain\` |
| \`block_args\` | Yes | Non-empty array of non-empty strings |
| \`reason\` | Yes | Non-empty string, max 256 chars |

### Rule Fields (\`rulebook_version\` 2)

Version 2 replaces \`subcommand\` and \`block_args\` with an exact-token \`match\` object. Version 1 rulebooks keep their fields and their behavior; a client that does not support version 2 rejects the rulebook instead of applying broader version 1 semantics.

\`\`\`json
{
  "name": "block-terraform-apply-destroy",
  "command": "terraform",
  "match": {
    "command_path": ["apply"],
    "any_args": ["-destroy", "--destroy"]
  },
  "reason": "Review a destroy plan first with 'terraform plan -destroy'.",
  "intent": "use_alternative"
}
\`\`\`

| Field | Required | Constraints |
|-------|----------|-------------|
| \`name\` | Yes | Same as version 1 |
| \`command\` | Yes | Same as version 1 |
| \`match.command_path\` | Yes | Non-empty array of non-empty command words |
| \`match.any_args\` | No | Non-empty array of unique non-empty argument tokens |
| \`match.exclude_args\` | No | Non-empty array of unique non-empty argument tokens |
| \`intent\` | No | Same as version 1 |
| \`reason\` | Yes | Same as version 1 |

### Matching Behavior (\`rulebook_version\` 2)

- **Command**: Normalized to lowercase basename, as in version 1.
- **Command path**: After recognized options and their values are skipped, the next command words must equal \`command_path\` exactly. AWS, gcloud, and Azure CLI value-taking global options are built in; Terraform's \`-chdir=dir\` is \`=\`-joined and is skipped with its own token.
- **Options that take a value**: For any other command, declare them once in the rulebook's \`options_with_values\`, such as \`"options_with_values": { "kubectl": ["-n", "--namespace", "--context"] }\`. The token after a declared option is read as its value for every rule of that command, so \`kubectl -n payments delete pod api\` matches \`"command_path": ["delete"]\`. Declared options add to the built-in ones.
- **Unrecognized options**: A token starting with \`-\` that is neither built in nor declared is skipped without consuming a value, so a value-taking option with a separate value (\`--newflag value\`) makes the rule miss. This fails open deliberately; declare the option to close the gap. A client older than this key ignores it and keeps missing those commands; it also refuses to add or update a rulebook whose \`blocked\` fixture depends on a declared option, because that fixture fails there.
- **\`any_args\`**: At least one listed token must appear literally among the arguments.
- **\`exclude_args\`**: Any listed token appearing literally among the arguments prevents the match, which is how a safe preview such as \`aws s3 rm --dryrun\` stays allowed.
- **No short-option expansion**: Arguments compare as exact tokens, so list every accepted spelling (\`"-destroy"\` and \`"--destroy"\`).
- **Literal and case-sensitive**: No regex, glob, or substring matching. The first matching rule wins.
- Release channels are separate rules: \`gcloud beta compute instances delete\` needs its own \`command_path\`.

### Test Fixture Fields

| Field | Required | Constraints |
|-------|----------|-------------|
| \`command\` | Yes | Non-empty shell command string |
| \`expect\` | Yes | \`"blocked"\` or \`"allowed"\` |
| \`rule\` | Required for blocked fixtures | Rule name expected to block the command |

Fixtures are optional documentation of intended behavior. Version 1 fixtures are shape-validated only. Version 2 fixtures are evaluated when a source is fetched by \`rule add\` or \`rule update\`, and by \`rule verify\`; a failing fixture rejects that source before it is written. Each fixture is read the way the hook reads a command, against this rulebook's rules only, so a wrapped spelling such as \`sudo docker system prune\`, \`env FOO=1 docker system prune\`, or \`bash -c 'docker system prune'\` is a valid \`blocked\` fixture. Built-in rules that can be turned off are not applied. A \`blocked\` fixture that another rule blocks first fails and names that rule; an \`allowed\` fixture fails only when one of this rulebook's rules matches. Wrappers from \`transparent_wrappers\` are not applied, because a rulebook must verify the same for every consumer. For the same reason no file is read: a fixture that runs a script by path, such as \`bash deploy.sh\`, is judged on its command line alone. Loading a rulebook does not re-evaluate fixtures. CC Safety Net never executes fixture commands; they are analyzer inputs only.

## Matching Behavior

The subcommand, argument, and option rules below describe \`rulebook_version\` 1 rules; version 2 rules match as described in Matching Behavior (\`rulebook_version\` 2). Execution order and transparent wrappers apply to both.

- **Command**: Normalized to lowercase basename with any trailing \`.exe\` removed (\`/usr/bin/git\` → \`git\`).
- **Subcommand**: The first command token after recognized Git and Docker global options and their values; \`--\` ends option parsing. An unrecognized option without \`=\` may consume the following token as its value.
- **Arguments**: Each \`block_args\` value is compared literally against every command token, including expanded short options. The command is blocked if **any** item matches.
- **Short options**: Expanded (\`-Ap\` matches \`-A\`).
- **Long options**: Exact match (\`--all-files\` does not match \`--all\`).
- **Execution order**: Built-in rules first, then custom rulebooks. Custom rules only add restrictions.
- **Transparent wrappers**: A configured wrapper such as \`rtk\` lets \`rtk git commit\` be analyzed as \`git commit\` only when \`git\` is protected by built-in analyzers or active custom rules. \`rtk -- git commit\` is also supported.

## Workflow

1. Run \`cc-safety-net rule init\` or create \`rule.json\` manually.
2. Optionally run \`cc-safety-net rule init --example\` to create an inactive example rulebook.
3. Use \`cc-safety-net rule wrapper add rtk\` for trusted transparent wrappers.
4. Run \`cc-safety-net rule add <source>\` after creating or choosing a rulebook source; add \`--only <rulebook...>\` or \`--ref <ref>\` for repository selection. The command adds the selected sources and syncs them.
5. Edit a local rulebook whenever you like: the edit is enforced on the next command, so there is nothing to run afterwards.
6. Run \`cc-safety-net rule update [source]\` to re-fetch remote sources and rewrite the vendored copies; the command prints what changed. A source with an ordinary update failure keeps its vendored copy while the other selected sources still update. Resource-limit failures remain fatal for the whole update.
7. Run \`cc-safety-net rule verify\` to validate config, local rulebooks, and shareable GitHub-source rulebook directories in the current repository (it does not fetch remote content).
8. Run \`cc-safety-net rule list\` to inspect active rulebooks and transparent wrappers.

A missing or invalid rulebook file makes that source inactive, and an unreadable or invalid \`rule.json\` makes every source in its scope inactive. Inactive sources stop applying their rules while other custom rules and all built-in protections stay active. Fix the file named in the diagnostic, or run \`cc-safety-net rule update\` when a remote source has not been vendored yet. Run \`cc-safety-net status\` to see degraded sources.
`;
