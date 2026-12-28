---
name: merge-pr
description: Merge the ready PR or stack, wait for main CI, release a patch, minor, or major version through prepare-release, then watch and verify the release notes, landing page, and docs workflows. Use only when the user invokes `/merge-pr <patch|minor|major>`.
argument-hint: <patch|minor|major>
disable-model-invocation: true
---

# Merge PR and release

Merge one PR chain into `main`, release it, and verify everything the release triggers. Bump: `$ARGUMENTS`.

## Rules

- The bump must be exactly `patch`, `minor`, or `major`. Otherwise stop and ask; never default one.
- Never release on a red or unfinished `main`.
- Never re-run a failed workflow to get green. Read `gh run view <id> --log-failed`, find the cause, and offer a fix. The one exception is a job that never started; see "Jobs that do not start".
- Wait in a background `until` loop (foreground `sleep` is blocked). You are re-invoked when it exits.
- Editing the GitHub release, dispatching a workflow to repair something, and pushing to another repo each need the user's approval. Show the exact change first.
- Record each run's URL as you go; the final report links them all.
- Read and change PRs and releases through `gh api repos/kenryu42/cc-safety-net/...` only. Never use `gh pr`, `gh release`, or `gh stack`: Claude Code cloud sessions refuse them. `gh run` and `gh workflow` work everywhere. "Cloud sessions" at the end lists what a cloud session cannot do at all.

## 1. Pick the chain to merge

```sh
gh api --paginate "repos/kenryu42/cc-safety-net/pulls?state=open&per_page=100" --jq '.[] | select(.user.login == "kenryu42") | {number, title, head: .head.ref, base: .base.ref, draft, url: .html_url}'
```

Chain PRs by `base` → another PR's `head`. A chain starts at a PR based on `main`; its top is the PR no other open PR is based on. Keep drafts in the chain; the check below stops on them.

- One chain (a stack or a single PR): its top is the target.
- Several chains: ask the user with `AskUserQuestion`, one option per chain, naming its PR numbers and titles.
- No chain: stop and say so.

For every PR in the chain, read `gh api repos/kenryu42/cc-safety-net/pulls/<n> --jq '{draft, mergeable, mergeable_state, sha: .head.sha}'`, then that head's checks: `gh api "repos/kenryu42/cc-safety-net/commits/<sha>/check-runs?per_page=100" --jq '.check_runs[] | {name, status, conclusion}'` and `gh api repos/kenryu42/cc-safety-net/commits/<sha>/status --jq '.statuses[] | {context, state}'`. Wait for pending checks; a check that stays queued or was cancelled goes through "Jobs that do not start". If any PR is a draft, conflicting, or has a failing check, stop and name it. Never merge only the ready lower part of a stack.

## 2. Merge

Main uses merge commits.

- Stack (two or more PRs): the merge request in `.agents/skills/ship-stack/references/stack-rest.md`, on the top PR, with `merge_method` `merge`. Wait until its status is `merged`.
- Single PR: `gh api -X PUT repos/kenryu42/cc-safety-net/pulls/<n>/merge -f merge_method=merge -f sha=<sha>`, with the head `<sha>` whose checks you read, so a head pushed since then is refused

The repository deletes merged branches itself.

Then resolve the merge commit and confirm it contains the top PR's head:

```sh
git fetch origin main --tags
SHA=$(git rev-parse origin/main)
git merge-base --is-ancestor "$(gh api repos/kenryu42/cc-safety-net/pulls/<top-pr> --jq .head.sha)" "$SHA"
```

## 3. Wait for main CI

Wait until push-triggered runs exist for `$SHA` and all are completed:

```sh
until gh run list --commit "$SHA" --json event,status --jq '[.[] | select(.event == "push")] | length > 0 and all(.status == "completed")' | grep -q true; do sleep 30; done
gh run list --commit "$SHA" --json workflowName,conclusion,url --jq '.[]'
```

Before starting that loop, run the runner check in "Jobs that do not start" once the CI run exists, so an offline runner is reported now instead of after a long wait.

All must be `success`. On a failure, do not release. A job that was `cancelled` with no steps goes through "Jobs that do not start". Any other failure: reproduce it locally with the matching step in AGENTS.md's "CI failures" section and offer the fix as a new PR.

### Jobs that do not start

A job that never got a machine ran no code, so there is nothing to diagnose in the repo. Which machine a job wants is decided by `ci.yml`, not by this skill: read it from the job's labels and act on what they say.

```sh
gh api "repos/kenryu42/cc-safety-net/actions/runs/<run-id>/jobs" --jq '.jobs[] | {name, status, conclusion, labels, steps: (.steps | length)}'
```

**Labels include `self-hosted`** (the job runs on the user's Mac):

```sh
gh api repos/kenryu42/cc-safety-net/actions/runners --jq '.runners[] | {name, status, busy}'
```

- A runner is `online`: the job starts when the runner is free. One runner takes one job at a time, so a second job waiting behind a `busy` runner is normal.
- No runner is `online`: the job will sit `queued` for up to a day. Do not wait. Tell the user at once that the Mac is asleep, off, or logged out, or that the runner service stopped, and that the runner's folder has `./svc.sh status` and `./svc.sh start`. Continue when a runner is `online`.

**Labels are GitHub-hosted** (such as `macos-latest`) and the job is `cancelled` with no steps: confirm the capacity signature in its annotations, "The job was not acquired by Runner of type hosted even after multiple attempts".

```sh
gh api "repos/kenryu42/cc-safety-net/check-runs/<job-id>/annotations" --jq '.[].message'
```

- With that signature, run `gh run rerun <run-id> --failed` once. Each attempt takes about 15 minutes to be cancelled again.
- If the same job is cancelled a second time, stop retrying on your own. Tell the user how long it has taken and ask whether to keep retrying or to stop here.
- Without that signature, or with any failed step, this is an ordinary failure: the "never re-run" rule applies.

## 4. Release

Compute the expected version from `origin/main`'s `package.json` and the bump, so later steps know the tag (`TAG=vX.Y.Z`). Record `PREV=$(git describe --tags --abbrev=0 origin/main)`.

```sh
gh workflow run prepare-release.yml -f bump="$ARGUMENTS"
```

Find the new run with `gh run list --workflow prepare-release.yml -L 1` (created after the dispatch), wait for it, then wait for the `publish $TAG` run it dispatches (`gh run list --workflow publish.yml --json displayTitle,databaseId,status,conclusion`).

- `prepare-release` failed in `verify`: nothing was tagged. Diagnose and offer a fix PR.
- `publish` failed: the tag exists. `publish.yml` skips what already exists, so offer `gh workflow run publish.yml --ref "$TAG" -f tag="$TAG"` after the cause is fixed. Never cut a new version to work around it.

The release created the tag after step 2's fetch, so fetch the tag in this repository and record the printed commit as `<tag-commit>`:

```sh
git fetch origin --tags
git rev-parse "$TAG^{commit}"
```

Confirm `gh api repos/kenryu42/cc-safety-net/releases/tags/$TAG --jq .draft` is `false` and `npm view cc-safety-net@${TAG#v} gitHead` equals `<tag-commit>`.

## 5. Watch the post-release workflows

Each run must be created after the release was published. The docs sync can take up to 90 minutes.
The publisher starts the docs notification independently. Release Notes calls the landing-page
notification after generating the notes. If either notification fails, diagnose that run before
waiting for the downstream sync it would have started.

| Run | Find it with |
|---|---|
| Release Notes and landing-page notification | `gh run list --workflow release-notes.yml` |
| Docs notification | `gh run list --workflow notify-landing-page-release.yml` |
| Sync Releases | `gh run list -R kenryu42/cc-safety-net-landing-page --workflow sync-releases.yml` |
| Sync Docs | `gh run list -R kenryu42/cc-safety-net-docs --workflow sync-docs.yml` |

Wait for all four with this loop, unchanged. Each `finished` call spells its flags out as separate words: a flag and its value kept in one variable (`r="-R owner/repo"`) reach `gh` as a single argument under zsh, which looks up a repo that does not exist. The loop stops on a `gh` error instead of reading it as "not finished yet".

```sh
PUBLISHED=$(gh api "repos/kenryu42/cc-safety-net/releases/tags/$TAG" --jq .published_at)
finished() {
  out=$(gh run list "$@" -L 1 --json status,conclusion,createdAt --jq "
    .[0] | select(.createdAt >= \"$PUBLISHED\" and .status == \"completed\") | .conclusion") ||
    { echo "gh run list $* failed" >&2; exit 1; }
  case "$out" in
    success) return 0 ;;
    "") return 1 ;;
    *) echo "Check the latest run for $* ($out)" >&2; exit 1 ;;
  esac
}
until finished --workflow release-notes.yml &&
  finished --workflow notify-landing-page-release.yml &&
  finished -R kenryu42/cc-safety-net-landing-page --workflow sync-releases.yml &&
  finished -R kenryu42/cc-safety-net-docs --workflow sync-docs.yml; do sleep 60; done
```

A background command lasts at most 10 minutes, so start the loop again when it times out. A failed run goes into step 7 with its `--log-failed` cause.

## 6. Verify the content

A green run does not prove the content. Check each:

**Release notes** (`gh api repos/kenryu42/cc-safety-net/releases/tags/$TAG --jq .body`):

- The body is not the `--generate-notes` default: no `## What's Changed` and no `**Full Changelog**`. If it is, the release-notes run did nothing; its `CLAUDE_CODE_OAUTH_TOKEN` in the `claude` environment may have expired.
- Read `git log --merges --format='%h %s' "$PREV..$TAG"` and `git diff "$PREV..$TAG" -- src`. Every user-facing change is covered; every claim is backed by the diff; every `#n` points to a PR or issue in this range.

**Landing page** — Compare the latest entry with the published tag and final GitHub notes.

```sh
NOTES=$(gh api "repos/kenryu42/cc-safety-net/releases/tags/$TAG" --jq .body)
gh api repos/kenryu42/cc-safety-net-landing-page/contents/app/_data/github-releases.json -H 'Accept: application/vnd.github.raw' |
  jq -e --arg tag "$TAG" --arg notes "$NOTES" '.[0].tagName == $tag and .[0].body == ($notes | gsub("\r\n?"; "\n") | gsub("^\\s+|\\s+$"; ""))'
```

**Docs**: in `../cc-safety-net-docs`, run `git fetch origin` and read `origin/main` only; do not touch the user's checkout.

- `git show origin/main:SOURCE-SYNC.json` has `sha` equal to the recorded `<tag-commit>`. If the run instead reported "Docs are current", that is right only when the release has no user-visible change.
- The sync commit's diff documents each user-visible change found above, and says nothing the source does not do.

## 7. Offer fixes

For each problem, show the user the cause and the exact fix, and apply it only after approval:

- For a transient generation failure, retry `gh workflow run release-notes.yml -f tag="$TAG"`. A successful run also notifies the landing page. An expired token needs the user to run `claude setup-token` and update the secret.
- For incorrect notes, show the corrected body as a diff and apply it with `gh api -X PATCH repos/kenryu42/cc-safety-net/releases/<release-id> -F body=@<file>` (the id is `.id` of `releases/tags/$TAG`). Verify the body before requesting a landing-page sync.
- For a failed notification, retry only the affected site with `gh workflow run notify-landing-page-release.yml -f tag="$TAG" -f target=docs` or `-f target=landing-page` after verifying the release notes.
- Landing page failed or stale: `gh workflow run sync-releases.yml -R kenryu42/cc-safety-net-landing-page`.
- Docs failed or wrong: `gh workflow run sync-docs.yml -R kenryu42/cc-safety-net-docs`, or a docs commit in `../cc-safety-net-docs` shown before pushing.

Re-verify whatever a fix touched.

## 8. Finish

If the working tree is clean, `git switch main && git pull --ff-only`; otherwise leave it and say why.

Report a table of every step and run (link, result), the released version, and anything still waiting on the user.

## Cloud sessions

A Claude Code cloud session reaches GitHub through a proxy that allows less. Do everything else in this skill as written, and hand these back to the user in the final report instead of retrying:

- Releases cannot be created, edited, or deleted. Show the corrected release notes and leave the edit to the user.
- The API reaches only this repository, so the Sync Releases and Sync Docs runs cannot be listed, and no workflow in another repository can be dispatched. Leave those two `finished` lines out of the wait loop.
- The landing page repository is private and cannot be read. Report its check as not verified.
- There is no `../cc-safety-net-docs` checkout. Clone `https://github.com/kenryu42/cc-safety-net-docs` into a temporary folder and read `origin/main` there. When `SOURCE-SYNC.json` does not hold the tag's commit yet, the sync may still be running; say so instead of calling it failed.
