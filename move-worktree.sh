#!/usr/bin/env bash
# One-off helper: moves the single .worktrees/<name>/ project into the repository root.
# Run from anywhere inside the repo. It does NOT commit. It deletes itself on success.
# Do not stage this file.
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

# ---------- 1. Inventory ----------
[ -d .worktrees ] || { echo "ERROR: .worktrees/ not found"; exit 1; }
mapfile -t SUBS < <(find .worktrees -mindepth 1 -maxdepth 1 -type d | sort)
if [ "${#SUBS[@]}" -ne 1 ]; then
  echo "ERROR: expected exactly one subfolder in .worktrees/, found ${#SUBS[@]}:"
  printf '  %s\n' "${SUBS[@]}"
  exit 1
fi
SRC="${SUBS[0]}"
echo "sourceRoot: ${SRC}/"

MANIFEST="$(mktemp)"
ENVLIST="$(mktemp)"
trap 'rm -f "$MANIFEST" "$ENVLIST"' EXIT

# Tracked-style files. Build output is excluded only at the SOURCE TOP LEVEL
# (./.git ./.next ./out ./dist ./coverage); node_modules is excluded at any depth.
# Local env files are handled separately (copied, never deleted).
(
  cd "$SRC"
  find . \( -name node_modules -o -path ./.git -o -path ./.next -o -path ./out \
            -o -path ./dist -o -path ./coverage \) -prune -o \
       \( -type f -o -type l \) \
       ! -name '.env' ! -name '.env.local' ! -name '.env.*.local' ! -name '*.tsbuildinfo' \
       -print | sed 's#^\./##' | LC_ALL=C sort
) > "$MANIFEST"

# Real local env files (may hold secrets): copied to root, must stay ignored/untracked.
(
  cd "$SRC"
  find . \( -name node_modules -o -path ./.git -o -path ./.next -o -path ./out \
            -o -path ./dist -o -path ./coverage \) -prune -o \
       -type f \( -name '.env' -o -name '.env.local' -o -name '.env.*.local' \) \
       -print | sed 's#^\./##' | LC_ALL=C sort
) > "$ENVLIST"

echo "files: $(wc -l < "$MANIFEST")"
echo "excluded: .git (gitfile), node_modules, top-level .next/out/dist/coverage, *.tsbuildinfo"
echo "conflicts:"
while read -r f; do
  if [ -e "$f" ]; then echo "  $f"; fi
done < "$MANIFEST"
echo "configFilesWithPathRefs:"
grep -E '(^|/)(package\.json|tsconfig.*\.json|next\.config\.[a-z]+|tailwind\.config\.[a-z]+|postcss\.config\.[a-z]+|Dockerfile|docker-compose.*\.ya?ml|Caddyfile)$|^\.github/workflows/.*\.ya?ml$' "$MANIFEST" | sed 's/^/  /' || true

if [ -s "$ENVLIST" ]; then
  while read -r f; do
    echo "WARNING: local env file will be copied to root, must stay untracked (may hold secrets): $f"
  done < "$ENVLIST"
fi

# ---------- 2. .gitignore check (against the moved layout) ----------
if [ -f "$SRC/.gitignore" ]; then
  echo "Checking moved .gitignore does not ignore moved files..."
  TMPIDX="$(mktemp -d)"
  if ! (
    cd "$TMPIDX"
    git init -q .
    tar -C "$ROOT/$SRC" -cf - -T "$MANIFEST" | tar -xf - -C "$TMPIDX"
    BAD="$(git check-ignore --stdin < "$MANIFEST" 2>/dev/null || true)"
    if [ -n "$BAD" ]; then
      echo "ERROR: moved .gitignore excludes these moved files (including .env.example if listed):"
      printf '%s\n' "$BAD" | sed 's/^/  /'
      exit 1
    fi
    # Required ignores
    mkdir -p node_modules .next
    : > node_modules/x; : > .next/x; : > .env; : > .env.local; : > .env.production.local
    for p in node_modules/x .next/x .env .env.local .env.production.local; do
      git check-ignore -q -- "$p" || echo "WARNING: .gitignore does not ignore '$p' - add it at review"
    done
  ); then
    rm -rf "$TMPIDX"
    exit 1
  fi
  rm -rf "$TMPIDX"
else
  echo "WARNING: moved project has no .gitignore - add one ignoring node_modules, .next, .env, .env.local, .env*.local"
fi

# ---------- 3. Move ----------
tar -C "$SRC" -cf - -T "$MANIFEST" | tar -xf - -C "$ROOT"
if [ -s "$ENVLIST" ]; then
  tar -C "$SRC" -cf - -T "$ENVLIST" | tar -xf - -C "$ROOT"
fi
[ -d "$ROOT/.git" ] || { echo "ERROR: root .git is not a directory"; exit 1; }

cmp "$SRC/README.md" README.md && echo "README.md identical to moved README.md"
while read -r f; do
  cmp -s "$SRC/$f" "$f" || { echo "ERROR: mismatch after move: $f"; exit 1; }
done < "$MANIFEST"

# Local env files must be ignored at root before anything is deleted.
if [ -s "$ENVLIST" ]; then
  # .gitignore is final after the next step; the .worktrees entry removal does not affect env rules.
  while read -r f; do
    cmp -s "$SRC/$f" "$f" || { echo "ERROR: env copy mismatch: $f"; exit 1; }
  done < "$ENVLIST"
fi

# ---------- 4. Clean .worktrees entry from .gitignore, then scan references ----------
if [ -f .gitignore ] && grep -qE '^/?\.worktrees/?$' .gitignore; then
  sed -i -E '/^\/?\.worktrees\/?$/d' .gitignore
  echo "Removed .worktrees entry from .gitignore"
fi

if [ -s "$ENVLIST" ]; then
  while read -r f; do
    git check-ignore -q -- "$f" || {
      echo "ERROR: $f is NOT ignored at root; refusing to continue (.worktrees left intact). Fix .gitignore."
      exit 1
    }
  done < "$ENVLIST"
fi

echo "Scanning for path references to .worktrees (outside .worktrees and .git)..."
if grep -rIn --exclude-dir=.git --exclude-dir=.worktrees --exclude-dir=node_modules \
     --exclude=move-worktree.sh -e '\.worktrees' . ; then
  echo "ERROR: fix the references above (path-only changes), then re-run the cleanup (.worktrees left intact)."
  exit 1
fi

# ---------- 5. Remove worktree, prune ----------
rm -rf .worktrees
git worktree prune
git worktree list
[ ! -e .worktrees ] || { echo "ERROR: .worktrees still exists"; exit 1; }
[ "$(git worktree list | wc -l)" -eq 1 ] || { echo "ERROR: stale worktree entry (if locked: git worktree unlock <path>, then prune)"; exit 1; }

# ---------- 6. Verify from root (reported, not committed) ----------
if [ -f package-lock.json ]; then PM_I="npm ci"; PM_B="npm run build"
elif [ -f pnpm-lock.yaml ]; then PM_I="pnpm install --frozen-lockfile"; PM_B="pnpm run build"
elif [ -f yarn.lock ]; then PM_I="yarn install --frozen-lockfile"; PM_B="yarn build"
else PM_I=""; PM_B=""; fi

if [ -n "$PM_I" ]; then
  if $PM_I && $PM_B; then
    echo "install/build OK"
  else
    echo "FAIL: install/build failed (fix config path references, not code)"
    exit 1
  fi
else
  echo "No lockfile found: install/build skipped"
fi

if [ -f Dockerfile ]; then
  if command -v docker >/dev/null 2>&1; then
    if docker build . ; then
      echo "docker build OK"
    else
      echo "FAIL: docker build failed"
      exit 1
    fi
  else
    echo "WARNING: docker not installed, docker build skipped"
  fi
fi

git add -A -n | sed 's/^/would stage: /'
git status --short
echo "Review the changes above. Nothing was committed. Local env files (if any) remain untracked."
rm -f -- "$0"
```

CONTRACT GAPS
- The contents of `.worktrees/<name>/` are not visible in the repository scan, so path fixes for `package.json`, `tsconfig`, `next.config.*`, Tailwind/PostCSS, `Dockerfile`, compose, `Caddyfile` and workflows cannot be written yet. The script stops if any `.worktrees` reference remains, and those edits must be path-only changes made once the files are readable.
- The final `.gitignore` and the file manifest are unknown for the same reason. The script checks that the moved `.gitignore` ignores none of the moved files (including `.env.example`) and that it ignores `node_modules`, `.next`, `.env`, `.env.local` and `.env*.local`.
- Install, build and `docker build .` results depend on the moved project and are reported when the script runs.
- `move-worktree.sh` is a temporary helper at the root and deletes itself on success. Do not stage it. It creates no new top-level folders.
