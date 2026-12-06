#!/usr/bin/env bash
# QA contract checks for "Move project from .worktrees into repository root".
# Temporary helper, like move-worktree.sh: run from the repo root, do not stage or commit it.
# Usage: ./verify-move.sh [path-to-original-README.md]
#   If the original moved README is still available (before .worktrees is deleted),
#   pass its path for a byte-identical comparison.
# Exit code 0 = all checks passed.
set -uo pipefail

ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || { echo "FAIL: not inside a git repository"; exit 2; }
cd "$ROOT"
SELF="verify-move.sh"
PASS=0; FAIL=0; WARN=0
ok()   { echo "PASS: $*"; PASS=$((PASS+1)); }
bad()  { echo "FAIL: $*"; FAIL=$((FAIL+1)); }
warn() { echo "WARN: $*"; WARN=$((WARN+1)); }

PLACEHOLDER_LINE="Personal developer portfolio site to sell my services; LinkedIn visitors land here."

echo "== 1. Worktree removed =="
if [ ! -e .worktrees ]; then ok ".worktrees/ does not exist"; else bad ".worktrees/ still exists"; fi
git worktree prune
if [ "$(git worktree list | wc -l)" -eq 1 ]; then ok "git worktree list shows only the main tree"; else bad "stale worktree entries:"; git worktree list; fi

echo "== 2. No git metadata copied =="
if [ -d .git ]; then ok "root .git is a directory"; else bad "root .git is not a directory"; fi
NESTED="$(find . -path ./node_modules -prune -o -path ./.git -prune -o -name .git -print)"
if [ -z "$NESTED" ]; then ok "no nested .git file or folder"; else bad "nested .git entries:"; echo "$NESTED"; fi

echo "== 3. README replaced =="
if [ -f README.md ]; then ok "README.md exists"; else bad "README.md missing"; fi
if [ -f README.md ] && [ "$(wc -l < README.md)" -gt 0 ] && ! { grep -qF "$PLACEHOLDER_LINE" README.md && [ "$(wc -l < README.md)" -le 4 ]; }; then
  ok "README.md is not the old placeholder"
else
  bad "README.md still looks like the old placeholder"
fi
if [ "${1:-}" != "" ]; then
  if [ -f "$1" ]; then
    if cmp -s "$1" README.md; then ok "README.md byte-identical to $1"; else bad "README.md differs from $1"; fi
  else
    bad "reference README not found: $1"
  fi
else
  warn "no reference README given, byte-identity not checked"
fi

echo "== 4. No .worktrees references =="
REFS="$(grep -rIn --exclude-dir=.git --exclude-dir=node_modules --exclude-dir=.next --exclude="$SELF" --exclude=move-worktree.sh -e '\.worktrees' . 2>/dev/null || true)"
if [ -z "$REFS" ]; then ok "no reference to .worktrees"; else bad "references to .worktrees found:"; echo "$REFS"; fi

echo "== 5. .gitignore rules =="
if [ -f .gitignore ]; then ok ".gitignore exists"; else bad ".gitignore missing"; fi
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
for p in node_modules/x .next/x .env .env.local .env.production.local; do
  mkdir -p "$TMP/$(dirname "$p")"
  if git check-ignore -q --no-index -- "$p"; then ok "ignored: $p"; else bad "NOT ignored: $p"; fi
done
if git check-ignore -q --no-index -- .env.example; then bad ".env.example is ignored"; else ok ".env.example is not ignored"; fi
IGN_TRACKED="$(git ls-files -ci --exclude-standard)"
if [ -z "$IGN_TRACKED" ]; then ok "no tracked file matches an ignore rule"; else bad "tracked files matching ignore rules:"; echo "$IGN_TRACKED"; fi
# Untracked files that .gitignore hides (excluding allowed generated/env paths) would be silently lost.
HIDDEN="$(git ls-files -oi --exclude-standard | grep -vE '^(node_modules/|\.next/|out/|dist/|coverage/|\.env$|\.env\.local$|\.env\..*\.local$|.*\.tsbuildinfo$|next-env\.d\.ts$)' || true)"
if [ -z "$HIDDEN" ]; then ok "no moved source/config file is hidden by .gitignore"; else bad "files hidden by .gitignore (check at review):"; echo "$HIDDEN"; fi

echo "== 6. No secrets or generated output tracked/staged =="
CAND="$(git ls-files --cached --others --exclude-standard | grep -E '(^|/)\.env(\.[^/]*)?$' | grep -vE '\.example$|\.sample$|\.template$' || true)"
if [ -z "$CAND" ]; then ok "no real .env file would be committed"; else bad "env files not ignored:"; echo "$CAND"; fi
GEN="$(git ls-files --cached --others --exclude-standard | grep -E '^(node_modules|\.next|out|dist|coverage)/' || true)"
if [ -z "$GEN" ]; then ok "no generated/dependency folders would be committed"; else bad "generated files would be committed:"; echo "$GEN" | head -20; fi
if git ls-files --cached --others --exclude-standard | grep -qx "$SELF"; then warn "$SELF is not ignored: do not stage it"; fi
SECRETS="$(git ls-files --cached --others --exclude-standard | grep -vE '(^|/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$|\.(png|jpe?g|webp|avif|ico|woff2?|ttf|otf|svg|pdf)$' | grep -vx "$SELF" | grep -vx move-worktree.sh | xargs -r grep -InE '(AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|re_[A-Za-z0-9]{20,}|sk_live_[A-Za-z0-9]+|ghp_[A-Za-z0-9]{30,})' 2>/dev/null || true)"
if [ -z "$SECRETS" ]; then ok "no obvious secret patterns"; else bad "possible secrets:"; echo "$SECRETS"; fi

echo "== 7. Config path references =="
if [ -f package.json ]; then
  ok "package.json at root"
  if grep -nE '(cd +[^&;"]+&&|--prefix|npm +-C|yarn +--cwd|pnpm +(-C|--dir))' package.json; then bad "package.json scripts change directory into a subfolder"; else ok "package.json scripts have no subfolder cd/prefix"; fi
else
  warn "no package.json at root"
fi
for f in tsconfig.json next.config.js next.config.mjs next.config.ts tailwind.config.js tailwind.config.ts tailwind.config.mjs tailwind.config.cjs postcss.config.js postcss.config.mjs postcss.config.cjs Dockerfile Caddyfile; do
  [ -f "$f" ] && ok "$f at root"
done
if [ -f tsconfig.json ] && grep -nE '"(baseUrl|include|paths)"' tsconfig.json >/dev/null; then
  if grep -nE '\.\./|/\.worktrees' tsconfig.json; then bad "tsconfig.json has parent-relative paths"; else ok "tsconfig.json paths are root-relative"; fi
fi
for tw in tailwind.config.*; do
  [ -f "$tw" ] || continue
  grep -nE '\.\./' "$tw" && bad "$tw content globs use parent-relative paths" || ok "$tw globs are root-relative"
done
for c in docker-compose*.yml docker-compose*.yaml compose*.yml compose*.yaml; do
  [ -f "$c" ] || continue
  if grep -nE '^\s*(context|dockerfile):\s*\S*\.\./' "$c"; then bad "$c has parent-relative build context"; else ok "$c build context ok"; fi
done
if [ -d .github/workflows ]; then
  WD="$(grep -rnE 'working-directory:' .github/workflows || true)"
  if [ -z "$WD" ]; then ok "workflows have no working-directory"
  else
    echo "$WD"
    BADWD="$(echo "$WD" | sed -E 's/.*working-directory:\s*//; s/["'\'']//g' | while read -r d; do [ "$d" = "." ] || [ "$d" = "./" ] || [ -d "$d" ] || echo "$d"; done)"
    if [ -z "$BADWD" ]; then ok "workflow working-directory values point to root or existing dirs"; else bad "workflow working-directory missing: $BADWD"; fi
  fi
  if grep -rnE 'context:\s*\S*\.\./' .github/workflows; then bad "workflow docker context is parent-relative"; else ok "workflow docker contexts ok"; fi
fi

echo "== 8. Install and build from root =="
PM_I=""; PM_B=""
if [ -f package-lock.json ]; then PM_I="npm ci"; PM_B="npm run build"
elif [ -f pnpm-lock.yaml ]; then PM_I="pnpm install --frozen-lockfile"; PM_B="pnpm run build"
elif [ -f yarn.lock ]; then PM_I="yarn install --frozen-lockfile"; PM_B="yarn build"; fi
if [ -n "$PM_I" ]; then
  if $PM_I; then ok "install: $PM_I"; else bad "install failed: $PM_I"; fi
  BUILD_LOG="$(mktemp)"
  if $PM_B >"$BUILD_LOG" 2>&1; then ok "build: $PM_B"; else bad "build failed: $PM_B"; tail -40 "$BUILD_LOG"; fi
  if grep -qiE "(Module not found|Can't resolve|Cannot find module|ENOENT)" "$BUILD_LOG"; then bad "build log has path/module resolution errors"; grep -iE "(Module not found|Can't resolve|Cannot find module|ENOENT)" "$BUILD_LOG" | head; else ok "no path resolution errors in build log"; fi
  rm -f "$BUILD_LOG"
  if [ -d .next/static/css ] && [ -n "$(find .next/static/css -name '*.css' -size +1k 2>/dev/null | head -1)" ]; then ok "production CSS emitted and non-trivial (Tailwind globs resolve)"; else warn "no production CSS above 1KB found in .next/static/css (check Tailwind content globs)"; fi
  if [ -d public ]; then ok "public/ exists at root"; else warn "no public/ folder (OG image, favicon expected by project notes)"; fi
else
  warn "no lockfile: install/build skipped"
fi

echo "== 9. Docker build context =="
if [ -f Dockerfile ]; then
  if command -v docker >/dev/null 2>&1; then
    if docker build -q . >/dev/null; then ok "docker build . from root"; else bad "docker build . failed"; fi
  else
    warn "docker not installed: docker build skipped"
  fi
  if [ -f .dockerignore ] && grep -qE '^/?(Dockerfile|package\.json|app|src|public)/?$' .dockerignore; then bad ".dockerignore excludes files the build needs"; fi
else
  warn "no Dockerfile at root"
fi

echo
echo "RESULT: $PASS passed, $FAIL failed, $WARN warnings"
[ "$FAIL" -eq 0 ]
```

## Manual test plan

| # | Check | Steps | Expected |
|---|-------|-------|----------|
| M1 | Inventory review | Before running the move, compare `find .worktrees/<name> -type f` with the planned list. | Every file is accounted for, including dotfiles such as `.github/`, `.gitignore`, `.env.example` and `.dockerignore`. |
| M2 | Structure preserved | Run `diff -r --exclude=.git --exclude=node_modules --exclude=.next .worktrees/<name> .` before deletion. | The only differences are the root-only items (`.git`, `.worktrees`, helper scripts). |
| M3 | README | Run `cmp .worktrees/<name>/README.md README.md`. | No output. Reviewer confirms the old placeholder text is gone. |
| M4 | Worktree gone | Run `ls -a`, `git worktree list`, `git branch -a`. | No `.worktrees`, a single worktree, and the other branch is not merged into the history. |
| M5 | No git metadata | Run `find . -name .git -not -path './.git' -not -path './node_modules/*'`. | Empty. |
| M6 | Secrets | Run `git status --short`, `git diff --cached --stat`, and look for `.env*`. | Only `.env.example`, containing placeholders, is listed. A real `.env` is untracked and ignored, and the reviewer is told about it. |
| M7 | `.gitignore` | Run `git status --ignored`, and `git check-ignore -v .env .env.local node_modules .next .env.example`. | The first four are ignored and `.env.example` is not. No moved source file is ignored. |
| M8 | Clean install and build | Delete `node_modules` and `.next`, then run `npm ci && npm run build` (or the package manager that matches the lockfile). | Exit 0, no module or path errors. |
| M9 | Docker | Run `docker build .`, then `docker compose config` if a compose file exists. | The build succeeds and compose resolves its paths. Deploy files are unchanged apart from path fixes. |
| M10 | Workflows | Read `.github/workflows/*.yml`. | `working-directory` and `context` values are `.` or an existing path. The target (GHCR, Hetzner, compose, Caddy) is unchanged. |
| M11 | Visual regression | Run `npm run start` (or `npm run dev`) and open the home page at 375px and 1280px. Compare with the worktree build. | The page is identical and styled. Hero, services, projects, about, testimonials, contact and footer all render, and Tailwind classes apply. |
| M12 | Assets | Check the Network tab and the page source. | The favicon, OG image, `public/` images and `next/font` files return 200. |
| M13 | Contact form (only if it exists) | Submit a valid payload, an invalid payload and a honeypot-filled payload. | The request, response and error shapes are the same as in the worktree. |
| M14 | Reference scan | Run `grep -rIn '\.worktrees' . --exclude-dir=.git --exclude-dir=node_modules`. | Empty, apart from the temporary helper scripts. |
| M15 | Helpers removed | Run `ls move-worktree.sh verify-move.sh`. | Neither file is present or staged before commit. |
| M16 | Diff review | Run `git status` and `git diff --cached --stat`. | The changes are the moved files, the README overwrite and the `.gitignore` edit, and nothing else. No new top-level folders exist beyond those in the worktree project. |

## Negative scenarios for the move script
- `.worktrees` contains 0 or 2 or more subfolders. The script must abort without changing anything.
- The moved `.gitignore` ignores a moved file, for example `public/` or `.env.example`. The script must abort.
- A `.worktrees` reference remains in a config file. The script must stop before deleting anything.
- The worktree is locked. `git worktree prune` leaves the entry, so unlock it first.
- A real `.env` is present. It is copied to the root, stays ignored, and is flagged at review.

## CONTRACT GAPS
- The contract defines no endpoints, so there are no HTTP contract tests. `verify-move.sh` checks the shared rules and the MoveManifest invariants instead.
- The contents of `.worktrees/<name>/` are not visible. Expected file lists, config values, route handlers (such as a contact form) and the tests for them cannot be written. M13 is conditional on that.
- The contract does not say where permanent tests should live. No test folder exists and no new top-level folders are allowed, so `verify-move.sh` is a temporary root helper that must not be committed.
- The contract gives no reference to the original README after `.worktrees` is deleted. Byte-identity can only be checked if the original path is passed to `verify-move.sh` before deletion.
- Install, build and `docker build .` results depend on the moved project and can only be reported after the scripts run.
