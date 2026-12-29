# Residual Risk Registry

This registry records bypass families adjudicated as **accepted residual risk** for standard mode
under the review boundary in `REVIEW.md` and the mode contract in `SECURITY.md`. Its job is to make
review converge: each family is adjudicated once, here, instead of re-litigated in every review
cycle. `docs/residual-risk-registry.json` is the canonical structured index for identifiers,
boundaries, affected modes, and adjudication metadata; this file is the human-readable rationale.

All command examples are analyzer input strings only. Do not execute them in a shell.

## How Reviews Consume This Registry

- A finding that falls inside a listed family is pre-adjudicated. It is not merge-blocking and does
  not get a standard-mode parser fix. Report it, if at all, as a non-blocking residual note.
- The productive response to a newly crafted bypass inside a listed family is a strict or paranoid
  fail-closed fixture (see `tests/gate/behavioral-contract-cases.ts`), not more standard-mode
  parser logic. Strict mode's fail-closed promise is finite and checkable; standard's blocklist is
  not.
- Realistic non-adversarial provenance or field evidence makes a standard-mode false negative
  must-fix. A reviewer-constructed shape may become a new residual family only when the automated
  gates in `REVIEW.md` pass and an independent classifier confirms it. Otherwise it is
  evidence-invalid.
- Corpus growth follows evidence, not imagination. New must-block entries in
  `tests/gate/behavioral-contract-cases.ts` come from field evidence; the fix is then the
  smallest change that makes the corpus pass, preferring an ownership boundary, a bounded
  conservative check, or a strict-only denial over parser fidelity.

## How a Family Gets Adjudicated

1. The primary agent verifies and classifies the finding using the deterministic decision order in
   `REVIEW.md`.
2. Existing-family matches reuse that family. Must-fix findings become behavioral-contract corpus
   entries before the smallest corrective change. Evidence-invalid findings create no registry
   entry.
3. A candidate new family requires an independent, context-isolated classifier. Both agents must
   agree on every gate; disagreement cannot accept risk.
4. Accepted new families get a strict or paranoid fail-closed fixture, a structured entry in
   `docs/residual-risk-registry.json`, and the rationale below.
5. Review confirms the registry entry and this document stay synchronized before the
   classification is complete.

RR-1 through RR-10 are immutable legacy records; `automated_from` marks that boundary. Entries
after RR-10 are adjudicated in one of two ways: `"kind": "automated"`, a classified finding that
carries a strict or paranoid fail-closed fixture, or `"kind": "design"`, a residual an adjudicated
design document accepted, whose `sources` cite that document and whose `strict_fixture` is `null`
because no analyzer input can fail closed on it.

Automated entries use this shape; the candidate identifies the adjudicated finding and the
evidence must cite existing repository files:

```json
{
  "id": "RR-11",
  "title": "Family Title",
  "boundary": "distinct-ownership-boundary",
  "affected_modes": ["standard"],
  "strict_fixture": {
    "path": "tests/gate/behavioral-contract-cases.ts",
    "case_id": "rr-11-case-id",
    "mode": "strict",
    "command": "analyzer input that must fail closed",
    "expected_rule_id": "expected.rule-id"
  },
  "adjudication": {
    "kind": "automated",
    "date": "YYYY-MM-DD",
    "candidate": {
      "summary": "Canonical description of the exact finding being classified.",
      "path": "src/relevant-source.ts",
      "line": 123
    },
    "documented_boundary": "SECURITY.md boundary",
    "evidence": [{ "path": "SECURITY.md", "note": "Relevant contract evidence." }]
  }
}
```

Add each automated fixture to the test file named by `strict_fixture.path` and assert the expected
blocking rule under its declared mode.

## What Is Never Residual Risk

A finding in any of these areas is always in scope and merge-blocking, no matter how contrived the
triggering input is:

- A catastrophic protection regressing in any mode: a recursive deletion of root or home, a
  destructive mutation of the protected Git metadata set, or a destructive mutation of the canonical
  user policy file that `main` blocks and the change allows.
- Strict or paranoid mode failing open where `SECURITY.md` documents fail-closed behavior.
- False positives: a safe command that agents commonly run being blocked.
- Documented resource bounds regressing, or new resource-exhaustion behavior such as catastrophic
  regex backtracking or unbounded recursion.
- Secret redaction failing in audit or diagnostic output, or the tool itself becoming a harmful
  vector (`SECURITY.md`, "The Boundary: Bug or Vulnerability?").

A constructed input that defeats a catastrophic protection `main` already misses is not a
regression. Without field evidence or a realistic agent task that produces it, it is a known gap:
record it and do not fix it.

A reviewer-constructed input that defeats a strict or paranoid fail-closed promise, or a
catastrophic protection the change regresses, is must-fix, but its remedy is limited: refuse the
shape fail-closed, so the parser reports it `invalid` and every level denies it, as `${ list; }`
function substitutions are refused. Never make the parser read a constructed shape more faithfully. Quote, operand-grammar,
subscript, or shell-version emulation is not a remedy for a constructed input, because each
refinement exposes the next constructed shape. The refusal must be positionless: keyed to the
presence of a construct (a quote, an escape, a substitution opener anywhere later in the command),
never to where quotes or escapes sit or whether they balance, because a position-based check is
emulation too and the next constructed shape defeats it. Measure the refusal's cost with an
audit-log replay. It is accepted without asking the maintainer, and its cost recorded in the
commit and the PR, when every command it newly denies at standard is already denied at strict on
main or cannot be parsed by the shell, or when the new denials total at most 0.01% of the replayed
commands. Otherwise narrow it to exclude those commands' shape without tracking positions, or
record the finding as a known gap.

## Adjudicated Families

### RR-1: Dynamic Executables and Computed Command Names

Command names assembled at runtime: `$(printf r)m -rf /`; `c=rm; "$c" -rf dir`;
`$(which rm) -rf dir`. Standard allows these by contract: helpful agents write the literal command
name, and resolving computed names means emulating shell expansion. Strict blocks the family as
`shell.dynamic-executable`.

Adjudicated 2026-07-22. Sources: `SECURITY.md` safety-preset contract; behavioral-contract case
"allows an executable assembled by command substitution at standard safety".

### RR-2: Command Structure Assembled Through Substitution

Flags or operands that materialize from substitution output at runtime, such as
`rm $(printf -- '-rf') dir`. Standard allows guarded structure-via-substitution; the bounded
conservative rules that already catch dynamic input, such as the xargs and GNU Parallel
dynamic-input rules and the linear dangerous-text scans, stay active. Strict fails closed on
substitution output in these positions, but not on a plain variable: `git clean $f`, `git $c`, and
`rm $f dir` are allowed in every mode, even when the same command assigns the variable. Refusing
variables there would block ordinary commands such as `git worktree add "$W" HEAD` and
`rm -f $S/x.log`: a replay of 9,485 logged commands at strict newly denied 48 (0.51%), all of them
ordinary work, and found no command that kept an option in a variable.

Adjudicated 2026-07-22; plain variables added 2026-12-29. Sources: `SECURITY.md` safety-preset
contract; `tests/gate/behavioral-contract-cases.ts`.

### RR-3: Unverifiable Recursive-Delete Targets

Recursive-delete targets whose runtime value static analysis cannot prove, such as
`rm -rf "$BUILD_DIR"` or computed paths under temp roots. Standard allows them because temp-cleanup
idioms are pervasive and blocking them is false-positive-prohibitive; strict blocks the family as
`rm.recursive-force-dynamic-target`, and that rule can be force-enabled under standard through
per-rule policy controls. `allow_paths` never apply to dynamic targets, and the catastrophic set
remains enforced.

Adjudicated 2026-07-22. Sources: `SECURITY.md` safety-preset and allow-path contracts;
`docs/rm-temp-target-security-findings.md` section 2;
`tests/gate/behavioral-contract-cases.ts`.

### RR-4: Runtime-Reconstructed Strings Inside Interpreter Code

Sensitive paths or commands assembled by interpreter expressions: `chr()` and
`String.fromCharCode()` character assembly, split base64 or hex fragments, concatenation,
reversal, and runtime-discovered filenames. Standard scans literals, including complete base64
literals; expression evaluation is refused because it would require partial interpreters for every
language. The complete mitigation is OS-level filesystem enforcement.

Adjudicated 2026-07-22. Sources: `docs/secret-protection-known-limitations.md`;
`docs/secret-protection-bypass-findings.md`.

### RR-5: Script and Interpreter File Bodies

Destructive content inside a file the analyzed command merely invokes, such as `bash setup.sh` or
`python tool.py`. Inline `-c` and `-e` code is analyzed. A shell script run by path (`sh`, `bash`,
`source`, `.`, `./x`) and a literal local PowerShell `.ps1` or `.psm1` (`. x`, `& x`, `.\x`,
`Import-Module x`, `pwsh -File x`) are read from disk best effort, and only a concrete rule match
in the body blocks: an uncertain result, an analysis limit, an unreadable or oversized file, or a path the same
command may have written keeps the outer command's verdict. Analysis stops at the script's first
result, so an early uncertain line hides later content. When a strict or paranoid run is uncertain,
the script is analyzed again with standard's uncertainty rules, so a line only those modes find
uncertain does not hide a later concrete match. Interpreter files such as
`python tool.py` are not read. A file can also change between the check and the run. This is
inherent residual risk for a static pre-execution text gate in every mode; the mitigation is
OS-level enforcement or a sandbox.

Adjudicated 2026-07-22. Source: `SECURITY.md` policy-file protection non-goals ("does not inspect
interpreter bodies").

### RR-6: Exact Shell-Expansion Emulation

Glob, brace, extglob, arithmetic, and `IFS` word-splitting semantics. Standard applies bounded
conservative checks and the documented compatibility exceptions (the only expansion it performs is
literal `$VAR`/`${VAR}` substitution, from literal assignments and literal `for` lists of at most
eight words, of a `cd` operand, a `git -C` or `git worktree remove` operand, a shell-script or
`source` operand (standard mode only), and the file a heredoc writer creates, plus `~`, `~/…`, `$HOME`
and a bare `cd` resolving a `cd` operand to the home directory; an assignment value also expands a
leading unquoted `~`, `$HOME`, `$PWD` and an exact `$(getconf DARWIN_USER_TEMP_DIR)`, read once from
`getconf` on macOS) but never exact expansion emulation; crafted expansion tricks that
survive those checks are residual, and strict-tier fail-closed behavior owns the adversarial case.

Adjudicated 2026-07-22. Sources: `SECURITY.md` non-goals ("does not expand shell globs or
braces"); `docs/rm-temp-target-security-findings.md` section 2.

### RR-7: Runtime Shell-State Mutation

Aliases, shell functions, `PATH` or `IFS` mutation, sourced files, and disabled built-ins crafted
to change what command text means at execution time. Tracking is limited to simple assignment-only
variables (a binding made inside a `then`/`do`/`case` body is forgotten when that body closes),
the literal options of a function call (a git command in the called body that holds an unexpanded
variable after its subcommand and before `--` is also judged with the call's literal arguments
starting with `-` added after the subcommand; arguments are never placed at `$1`, `$2` or `$@`, so
a target passed to a function stays unresolved, an option meant for another command in the body can
block the call, and options are not followed through a second function),
literal `for` lists of at most eight words, explicit `cd` whose operand is literal or expands from
those variables (a `cd` into a directory that exists at analysis time, or that an earlier `mkdir`
in the same command created, with no redirection other than a plain `<`, `>`, `>>` or `>|` to
`/dev/null`, is assumed to succeed, so an `||` fallback after it is never analyzed and a line after
`cd X && A` runs in X; a `cd` inside a compound body may not have run, so an `else` or `elif`
branch starts from the directory the `then` body started in, and after `fi`, `done` or `esac`
analysis continues from the directory each branch ended in, plus that starting directory unless an
`else` made one branch certain; a `;;` between `case` arms is not such a boundary; a command
negated by `!` is analyzed from both the directory before it and the one after it, on its success
and failure paths alike), and the
documented shell-state factors; the linear dangerous-text scans still
catch recognizable destructive text regardless of surrounding structure.

Adjudicated 2026-07-22. Sources: `REVIEW.md` threat model (runtime mutation); `SECURITY.md`
policy-file protection scope.

### RR-8: Quoting-Concatenation and Analyzer-Marker Attacks

Crafted quote concatenation aimed at analyzer internals, such as the sentinel-spoofing shape
`rm -rf "$tmp" '__PREFIX_'SUFFIX__`. The archetype was eliminated when the internal parser replaced
sentinel-based quote rewriting; no sentinel markers exist in the analyzer today. The family remains
adversarial by construction, and standard mode makes no bypass-proof claim against deliberate
quoting tricks. The same input causing
a strict or paranoid fail-open is never residual.

Adjudicated 2026-07-22. Source: `docs/rm-temp-target-security-findings.md` section 1.

### RR-9: Exact Tool-Language Emulation

Full emulation of `find` actions, `xargs`, GNU Parallel, archive member layouts, `find`-style
simulation, remote filenames, or a transfer's final filename. Bounded conservative rules stay
active in standard, including `find.delete` and the xargs and parallel dynamic-input rules; exact
argument-language emulation is refused in every mode.

Adjudicated 2026-07-22. Sources: `REVIEW.md` threat model; `SECURITY.md` policy-file protection
non-goals.

### RR-10: Standalone Metadata-Only Sensitive-Path Checks

Metadata-only discovery of built-in sensitive paths, such as `ls -la ~/.ssh` or `stat .env`.
Standard intentionally allows standalone metadata checks while keeping content access blocked;
strict and paranoid block metadata-only discovery.

Adjudicated 2026-07-22. Source: `SECURITY.md` safety-preset contract.

### RR-11: Adversarial Repo-Delivered Configuration

A cloned repository ships `.cc-safety-net/policy.json` or custom rules that weaken protection
relative to the user's own policy, and social-engineers the clone. The project policy is honored as
written, loosenings included, unless the user sets `CC_SAFETY_NET_PROJECT_TIGHTEN_ONLY=1`, because
within a team the committed file is the leader's legitimate artifact and git is its delivery
mechanism, not an attack channel. Distinguishing a leader's file from a hostile one needs a trust
gesture per repository, which was rejected: it defends against an adversary CC Safety Net does not
claim to stop, since a hostile agent can uninstall the tool outright. A weakening is measured
against the user policy file with its level raised by `CC_SAFETY_NET_LEVEL`. With the switch set,
every such weakening is ignored while the project file's tightenings still apply; project custom
rules only ever add denials. A project level never lowers `CC_SAFETY_NET_LEVEL`, but without the
switch a project `safety.overrides` entry can turn off a capability that level enables. The
`CC_SAFETY_NET_STRICT` and `CC_SAFETY_NET_PARANOID*` flags apply after every policy override, so a
project file never turns them off. Every weakening is listed in `status` and `doctor`, marked as
ignored under the switch; the statusline and the GUI flag only weakenings in force.
A `command_tools` declaration in a project `rule.json` is not a weakening and is honored with or
without the switch: it analyzes a tool the integration does not know exactly as a built-in shell
tool is analyzed at the user's own level, including that level's sensitive-path strictness.

Adjudicated 2026-08-28. Sources: `TEAM-POLICY-DESIGN.md` threat model adjudication;
`TEAM-POLICY-DESIGN.md` rejected alternatives (trust-gated weakening).

### RR-12: Project Policy Guard Best-Effort Gaps

The guard on `<project>/.cc-safety-net/policy.json` inherits the user-scope gaps: writes laundered
through `git` are not recognized as mutations of the protected file. Brace groups and subshells are
traversed by the guard; `tests/gate/guards/policy-protection.test.ts` locks group coverage for both
scopes. The guard exists for the mistake model, a helpful agent routing around a block, and that
agent writes the file plainly. Closing the gaps means the exact-shell-emulation work already
refused in RR-5 through RR-9, on a file whose deliberate-attack case is RR-11 and therefore out of
scope. The complete mitigation is filesystem permissions.

The `policy apply` invocation block carries the same standard: it recognizes the documented
runner forms (direct bins, `npx`/`bunx`/`pnpx`, `dlx` and `exec` subcommands, runtime
entrypoints, versioned specs, interleaved options) but does not emulate every package runner's
full option grammar, and an unrecognized spelling passes the guard. The backstop is the command
itself: `policy apply` refuses to run without an interactive terminal, so an invocation that
slips past the guard still cannot apply silently.

Adjudicated 2026-08-28. Sources: `TEAM-POLICY-DESIGN.md` guard extension; `SECURITY.md`
policy-file protection non-goals.

### RR-13: Live Rulebook Files Lose Edit-Pending Enforcement

Rulebooks are read from their files on every tool call, so an accidentally corrupted or deleted
`rulebook.json` drops that source's rules fail-open instead of keeping the last validated version
enforced, which is what the retired lock and cache provided. The loss is bounded to custom rules:
built-in protections and the effective policy are untouched, other sources stay active, and the
condition is named with its file in block messages, `status`, the statusline, and `doctor`. Keeping
the old behavior meant keeping a digest over co-located data that anything able to corrupt the
rulebook could regenerate beside it. Deliberate removal of a project rule was already accepted by
the threat model as weakening relative to team intent but never below the user baseline.

Adjudicated 2026-08-28. Sources: `TEAM-POLICY-DESIGN.md` live-loading; `TEAM-POLICY-DESIGN.md`
accepted residuals.

### RR-14: Vendored Rulebook Drift Until Update

`rule add` and `rule update` write the fetched rulebook into `<rulebook-name>/rulebook.json`, and
nothing re-fetches afterwards. A vendored file edited locally, or an upstream repository that moves
on, drifts until someone runs `rule update`. This is the price of the offline runtime contract:
members never fetch, so a clone is protected with no network access and no per-repo command. Drift
is visible where it matters, in the vendored file's own git history and in the diff `rule update`
prints before overwriting.

Adjudicated 2026-08-28. Source: `TEAM-POLICY-DESIGN.md` vendoring remote sources.

### RR-15: GUI Session Token Readable by the Agent That Launches It

`gui` prints its session URL, token included, on stdout. An agent that launches the command itself
therefore reads the token and can drive the token-gated write endpoints, including the
project-policy apply that writes `<dir>/.cc-safety-net/policy.json`. The token defeats
browser-origin attacks — another page, or a process that never saw that line, cannot reach the
loopback server — but it cannot exclude the launcher, because handing it over is what lets the
browser page work at all. The exposure pre-exists for user-policy writes; project-policy writes are
the reason to record it now, since the same token reaches a file the rest of a team loads. What
still holds against the mistake model is the direct route: the always-on policy-file guard and the
`policy apply` invocation block deny an agent editing or applying those files by command. Closing
the gap needs a confirmation channel the browser session cannot supply on its own, which a
single-user localhost session tool does not justify.

Adjudicated 2026-08-29. Sources: `REVIEW.md` threat model; `SECURITY.md` policy-file protection
non-goals.

### RR-16: Scripts Run From Node and Python Inline Code

Analyzing inline Node or Python code (`node -e`, `python3 -c`) does not read the script files that
code names. Backticks and `$( )` are not command substitution in those languages, and reading the
file a string names blocked harmless code on prose that mentions a destructive command (#403). The
code itself is still analyzed by the same rules as before, so a destructive command it spells out
keeps the verdict it had. A script it runs is
not followed, including the forms `main` followed before this entry: a path in backticks or `$( )`
inside a string handed to a shell (``execSync("echo `x.sh`")``, ``os.system("echo `x.sh`")``), a
path in a JavaScript template literal (``execSync(`x.sh`)``), and printed text a shell then
evaluates (``eval "$(python3 -c 'print("`x.sh`")')"``). These are an accepted exception to the
catastrophic-regression rule in "What Is Never Residual Risk": the same script run without
backticks (`execSync("./x.sh")`, `subprocess.run(["./x.sh"])`, `node run.js`) was never followed,
so the lost denials depended on quote style, and no check of the code's text can tell a string that
is printed from one that is run. Top-level Ruby and Perl inline code, where backticks run commands,
still follows the script, but nothing nested inside Node or Python code does, including a `ruby -e`
or `perl -e` command.

Adjudicated 2026-12-07. Source: maintainer decision on issue #403, recorded in PR #410.

### RR-17: A Hook That Fails Lets the Call Run

When CC Safety Net cannot reach a verdict on a tool call, it allows the call by default in
command-hook integrations, in the in-process plugins for OpenCode, Pi, OpenClaw, Amp, and DeepSeek
Harness, and in the Hermes Agent plugin. That covers an unexpected error anywhere in the hook or plugin, including a crash
while analyzing one specific command, hook input or a host event it cannot read, a host that gives
no workspace, and a session working directory or workspace root that is unusable or outside the
workspace. It prints a stderr notice naming what failed. An error caught by the outermost handler
also prints the raw `CC Safety Net error:` line before it; a crash inside the analyzer prints only
the notice, plus its cause with `CC_SAFETY_NET_DEBUG=1` on every host but OpenCode. It writes one
audit entry with decision `allow` and the failure's rule id when it knows the session: a plugin
whenever the host names one, a command hook when its input was parsed and names a session and the
failure happens while handling the tool call. Input that cannot be parsed, an error before the
input is parsed, and an error in the hook runner outside the tool-call handling leave only stderr.
The Hermes Agent plugin also allows the call, with only the stderr notice, when its analyzer is not
on PATH or cannot start, runs past 20 seconds, exits non-zero, or prints output it cannot read, and
when Hermes' own directory lookup is missing.
A command whose text crashes the analyzer therefore runs unchecked: a crash on one command cannot
be told apart from a broken install that crashes on every call, and blocking every call drives
users to uninstall. `CC_SAFETY_NET_BLOCK_ON_HOOK_FAILURE=1` restores the block. Verdicts about the
call itself keep blocking either way: input past an analysis or size limit,
`analysis.strict-unparseable`, `tool-call.malformed`, a requested working directory that is
unusable or outside the workspace, an OpenClaw `exec` whose `host` is neither `auto` nor `gateway`,
and a plugin call the host already cancelled. When the hook process never starts, the host kills it
at its timeout, or a host fails to load the plugin, the host decides, and the variable cannot
change that. The Cursor hook entry does not set `failClosed`, so Cursor runs the call in those
cases.

Adjudicated 2026-12-14. Source: maintainer decision on the hook-failure fail-open change.

### RR-18: Commands on a DeepSeek Harness Execution Host Are Checked by Path Text Only

A DeepSeek Harness `bash` call that targets an execution host (a WSL distribution, an SSH machine)
runs on a filesystem this process cannot read. CC Safety Net analyzes it in the directory the host
names for the call, `execution.host.cwd`, and compares paths as text: a `cd` target is accepted
without being checked, every other path counts as missing, and no symlink is followed. A recursive
delete through a symlink inside the workspace that points outside it (`rm -rf link/`) is therefore
allowed, a write to a secret-named file is treated as creating it, a script the command runs is not
read, and a project policy file on the host is not loaded. Git metadata is protected by name only:
`.git` directly under the call's directory and under the host's directory, not a git directory
that lives elsewhere, such as a linked worktree's or a parent repository's. `~` and `$HOME` are
this machine's home, not the host's, so only the spelled forms (`rm -rf ~`, `rm -rf $HOME`) are
caught as home deletions. When DeepSeek Harness itself runs on Windows, paths are compared without
regard to case, so a host directory whose name differs from the workspace's only by case counts as
the workspace. Before this entry the same calls were analyzed in an empty local placeholder
directory, which checked none of these either and denied every `cd` to an absolute path and every
absolute path inside the real workspace. Calls with no execution host, and a host that names no
directory, are analyzed as before.

Adjudicated 2026-12-28. Source: maintainer decision on issue #489.
