#!/usr/bin/env bash
# PreToolUse hook (Bash): before Claude runs `git commit`, run `npm run verify`
# (lint + build + smoke test). Silent on success. On failure, blocks the commit
# (exit 2) and prints a short error summary for Claude to fix.
#
# Skipped when every changed file is one that can't affect the app:
# Markdown, context/, latex/, the resume PDF, .claude/, .github/.

set -uo pipefail

command=$(jq -r '.tool_input.command // ""')

# Only act on commands that run `git commit`.
if ! grep -Eq '(^|[;&|[:space:]])git([[:space:]]+-[^[:space:]]+)*[[:space:]]+commit([[:space:]]|$)' <<<"$command"; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel)}" || exit 0

# Staged, unstaged and untracked files. Unstaged and untracked are included
# because the same command may `git add` or `commit -a` them first.
changed=$(
  {
    git diff --cached --name-only
    git diff --name-only
    git ls-files --others --exclude-standard
  } | sort -u
)

needs_verify=$(grep -Ev '(\.md$|^context/|^latex/|^public/Sherif_Essam_Resume\.pdf$|^\.claude/|^\.github/)' <<<"$changed" || true)
if [[ -z "$needs_verify" ]]; then
  exit 0
fi

log=$(mktemp -t verify-before-commit)
if npm run verify >"$log" 2>&1; then
  rm -f "$log"
  exit 0
fi

{
  echo "Commit blocked: \`npm run verify\` failed. Fix the problem, then commit again."
  echo "Full log: $log"
  echo "--- summary ---"
  grep -E '^\.\/|error|Error|✘|failed|Failed|[0-9]+ (passed|failed|skipped)' "$log" \
    | grep -v 'node_modules' \
    | awk '!seen[$0]++' \
    | head -40
} >&2
exit 2
