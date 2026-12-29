---
name: is
description: Analyze GitHub issues (bugs or feature requests)
disable-model-invocation: true
---

# Issue study

Analyze the GitHub issue or issues specified in `$ARGUMENTS`.

For each issue:

1. Read the full issue, including all comments and linked issues or pull requests.
2. Do not trust analysis in the issue. Verify the behavior independently and derive the analysis from the code and execution path.

## Triage first

Before any root-cause work, answer these and put them at the top of the result:

1. Kind: tool failure (crash, hang, install, configuration), regression, missed detection,
   false positive, or feature request.
2. Evidence: does the report meet `CONTRIBUTING.md`? A false positive needs the log entry of a
   block from real agent work, not of a reproduction the reporter ran. A missed detection needs
   the agent's transcript. Say what the issue actually contains. A frequency claim without
   entries is a claim.
3. Safety level: standard, strict, or paranoid.
4. The reporter's earlier issues on this repository and how they ended.

Then choose the depth:

- Evidence is present, or an exception in `CONTRIBUTING.md` applies (tool failure, regression,
  everyday command blocked at standard), or the issue is a feature request: do the full
  analysis below.
- Otherwise: reproduce the behavior, name the cause in a sentence or two, and stop. Do not
  design a fix. Draft a short reply that asks for the missing evidence. Do not post it.

## Full analysis

For a bug:

- Ignore root cause analysis in the issue. It is likely wrong.
- Read all related code files in full. Do not truncate them.
- Trace the code path and identify the actual root cause.
- Check the history of the code at fault. If an earlier fix for the same symptom is there, say
  so and propose replacing that mechanism, not adding to it.
- Propose the smallest fix that cures the cause the evidence shows. Keep cases nobody reported
  out of it and list them separately.
- List every verdict the fix changes, and call out each block that becomes an allow.

For a feature request:

- Do not trust implementation proposals in the issue without verification.
- Read all related code files in full. Do not truncate them.
- Propose the most concise implementation approach.
- List the affected files and required changes.

Do not implement changes unless the user explicitly asks. Analyze and propose only.
