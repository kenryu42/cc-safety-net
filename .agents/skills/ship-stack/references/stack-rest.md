# Stacked PRs with git and the REST API

A stack is a chain of branches, each based on the one below, with one PR per branch and a GitHub
stack object linking the PRs. Everything here uses `git` and `gh api repos/OWNER/REPO/...`, where
`OWNER/REPO` is the last two path segments of `git remote get-url origin`, without a trailing
`.git`.

Never use the `gh stack` extension, `gh pr`, or `gh api graphql`. Claude Code cloud sessions refuse
GraphQL and cannot install the extension, and one procedure everywhere keeps local and cloud
sessions in step.

## Read a stack

Find the PR for a branch, then the stack that holds it:

```bash
gh api "repos/OWNER/REPO/pulls?head=OWNER:<branch>&state=open" --jq '.[0].number // empty'
gh api "repos/OWNER/REPO/stacks?pull_request=<number>"
```

The second call returns `[]` when the PR is not in a stack. Otherwise it returns one stack:

- `number`: the stack number, used in the stack URLs below;
- `base.ref`: the trunk;
- `pull_requests`: the layers from bottom to top, each with `number`, `state`, `draft`, `head.ref`,
  and `head.sha`.

`gh api repos/OWNER/REPO/pulls/<number>` gives one PR's `base.ref`, `mergeable_state`, and `draft`.

## Start a stack and add layers

```bash
git switch <trunk> && git pull --ff-only
git switch -c <first-branch>
```

Each later layer branches from the layer below it, once that layer's commits exist:

```bash
git switch <branch-below> && git switch -c <next-branch>
```

## Submit

Push every layer that has new commits, bottom first:

```bash
git push -u origin <branch>
```

Open a PR for each layer that has none. The base is the layer below, or the trunk for the bottom
layer. Do not pass `draft`: the review bots skip drafts.

```bash
gh api repos/OWNER/REPO/pulls -f head=<branch> -f base=<branch-below> -f title='<conventional title>' -f body='<summary>'
```

Change a title later with `gh api -X PATCH repos/OWNER/REPO/pulls/<number> -f title='…'`.

Link the PRs. A stack needs at least two PRs, so a single bottom layer stays a plain PR until the
second layer has one. Create the stack from the PR numbers, bottom first:

```bash
gh api repos/OWNER/REPO/stacks --input - <<< '{"pull_requests":[<bottom>,<next>]}'
```

Append later layers to the top with only the new PR numbers:

```bash
gh api repos/OWNER/REPO/stacks/<stack-number>/add --input - <<< '{"pull_requests":[<new-top>]}'
```

## Fix a lower layer and restack

Commit the fix on the layer that owns it, then replay everything above it from the top branch.
`--update-refs` moves every branch in between:

```bash
git switch <owning-branch>            # commit the fix here
git switch <top-branch>
git rebase --update-refs <owning-branch>
git push --atomic --force-with-lease origin <owning-branch> <each-branch-above> <top-branch>
```

`--update-refs` skips a branch that is checked out in another worktree, which would leave that layer
on the old commits. Check `git worktree list` before the rebase and release any such branch.

The PRs keep their bases and the stack keeps its layers after the force-push.

To move the whole stack onto a newer trunk, or past a merged bottom layer:

```bash
git fetch origin <trunk>
git switch <top-branch>
git rebase --update-refs origin/<trunk>
git push --atomic --force-with-lease origin <every-open-layer>
```

When a rebase stops on a conflict, resolve it the way the repo's instructions say for generated
files, `git add` the result, and `git rebase --continue`. Never rebase one middle layer by itself:
the layers above it would keep the old commits.

## Remove a stack

```bash
gh api -X POST repos/OWNER/REPO/stacks/<stack-number>/unstack
```

The PRs stay open as ordinary PRs. Close one with
`gh api -X PATCH repos/OWNER/REPO/pulls/<number> -f state=closed`.

## Merge

Merging is the user's decision. Merge every layer up to and including `<top>` in one request:

```bash
gh api -X PUT repos/OWNER/REPO/pulls/<top>/merge-async --input - <<< '{"merge_method":"merge","merge_action":"direct_merge"}'
```

A `202` answer carries a `uuid`; poll `gh api repos/OWNER/REPO/pulls/<top>/merge-async/<uuid>` until
its `status` is no longer `pending`. Use the repo's merge method.

## Cloud session limits

- A cloud session cannot delete a remote branch: `git push --delete` and the refs API both answer
  403. Merged branches are deleted by the repo's "delete branch on merge" setting. Report any other
  leftover branch to the user.
- The GitHub API reaches only the session's own repository. Read another public repository with
  `git clone` or `raw.githubusercontent.com`.
- Draft, ready-for-review, auto-merge, and review-thread actions have REST routes there:
  `POST pulls/<n>/ccr/ready_for_review`, `POST pulls/<n>/ccr/convert_to_draft`,
  `PUT` or `DELETE pulls/<n>/ccr/auto_merge`, `GET pulls/<n>/ccr/review_threads`, and
  `POST pulls/<n>/ccr/comments/<comment-id>/resolve`.
