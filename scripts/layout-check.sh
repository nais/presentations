#!/usr/bin/env bash
# Layout check for decks: pnpm layout:check [deck...] [-o shots-dir]
# With no deck named, checks the decks changed since origin/main (all decks if shared/ changed).
set -uo pipefail
cd "$(dirname "$0")/.."
out=(); decks=()
while [ $# -gt 0 ]; do
  case $1 in -o) out=(-o "$2"); shift 2 ;; *) decks+=("$1"); shift ;; esac
done
if [ ${#decks[@]} -eq 0 ]; then
  base=${BASE_REF:-origin/main}
  changed=$(git diff --name-only "$base"...HEAD)
  if echo "$changed" | grep -q '^shared/'; then
    decks=($(ls presentations))
  else
    decks=($(echo "$changed" | sed -nE 's#^presentations/([^/]+)/.*#\1#p' | sort -u))
  fi
fi
[ ${#decks[@]} -gt 0 ] || { echo "layout-check: no changed decks"; exit 0; }
port=3092; rc=0
for d in "${decks[@]}"; do
  [ -f "presentations/$d/slides.md" ] || continue
  PORT=$port node scripts/layout-check.mjs "presentations/$d" "${out[@]}" || rc=1
  port=$((port + 2))
done
exit $rc
