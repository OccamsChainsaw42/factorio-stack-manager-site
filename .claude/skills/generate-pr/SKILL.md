---
name: generate-pr
description: Draft and open a pull request for the current branch from its real diff, after the user signs off on the exact title and body. Use when asked to open or create a PR.
---

1. Stop if the branch is `main`, if there are uncommitted changes (ask what to do with them), or if the
   branch already has an open PR (offer to update it).
2. Read every commit and the full diff against `origin/main`. Don't draft from the log alone.
3. Run the `preflight` skill.
4. Fill in `.github/pull_request_template.md`. List only checks that were actually run, and say what
   wasn't checked. No AI attribution.
5. Show the exact title and body, ask "Should I open this PR as shown?", and end your turn. Show them
   again after any change.
6. Once approved, push the branch and create the PR as a draft unless asked otherwise.
7. Give the PR's link.
