# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues on `RexPeng1990/rexpeng1990.github.io`. Use the
`gh` CLI for all operations; it infers the repo when run inside a clone.

## Conventions

- **Create**: `gh issue create --title "..." --body "..."`. For multiline text, write
  a file inside this repository and use `--body-file`, then delete the file.
- **Read**: `gh issue view <number> --comments`.
- **Comment**: `gh issue comment <number> --body "..."`.
- **Labels**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`.
- **Close**: `gh issue close <number> --comment "..."`.

Issue bodies stay short. Link existing specifications and evidence rather than
copying them. Issues own state and dependencies; a bounded task can keep its
acceptance criteria in the issue body without creating a duplicate document. Use the
tracker's native blocking relationship for actual blockers, not artificial stage gates.

## What does and does not become an issue

- Track unfinished commitments, real defects, blockers and deferred acceptance. Reuse
  an existing issue for the same outcome; create a new one when independent
  ownership, acceptance or dependencies need tracking.
- Small corrections completed in the current task need no new issue. Do not backfill
  completed history or create-and-close tickets for every rejected option.
- Put a decision not to act in its existing issue or ADR with a reason.
- Close an issue when its full acceptance scope lands. Do not close an issue that
  still owns integration, activation or external validation.

PR descriptions and commit messages use `Refs #N` while the issue still owns
deployment, activation, screen checks or any external acceptance; record the evidence
on the issue afterwards and close it manually. Use `Closes #N` / `Fixes #N` only when
merging itself completes the issue's entire acceptance scope.

Query relevant issues once before tracked work, shared-file changes or reporting a
finding as new. Reuse the result until scope, ownership or state may have changed.
Comments record meaningful decisions, blockers or delivery, not every tool call or
stage transition. An issue or stage boundary is not an owner approval gate.

## Triage labels

| Role | Label in this tracker | Meaning |
| --- | --- | --- |
| `needs-triage` | `needs-triage` | Maintainer needs to evaluate this issue |
| `needs-info` | `needs-info` | Waiting on reporter for more information |
| `ready-for-agent` | `ready-for-agent` | Fully specified, ready for an unattended agent |
| `ready-for-human` | `ready-for-human` | Requires human implementation |
| `wontfix` | `wontfix` | Will not be actioned |

`ready-for-agent` must not be applied to work that needs one of the approvals listed
in `AGENTS.md` § Autonomy and approval boundary; that section outranks any label.

A new repository does not have these labels. When one from this table is missing,
create it with `gh label create <label> --description "<meaning>"` before applying it.
That counts as labelling under `AGENTS.md`, not as a repository settings change.

This repository currently has only the GitHub default labels, so `wontfix` is the only one above that exists. Create a missing label with `gh label create <name>` the first time it is needed.
