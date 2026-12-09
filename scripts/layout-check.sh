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
pidfile=$(mktemp)
# Always stop Chrome and the Slidev server, also when node is killed before its own cleanup.
pids=()
cleanup() {
  for p in "${pids[@]:-}"; do [ -n "$p" ] && kill "$p" 2>/dev/null; done
  while read -r p; do [ -n "$p" ] && kill -- "-$p" 2>/dev/null; done <"$pidfile"
  rm -f "$pidfile"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
# Decks run in parallel, each with its own port pair; LAYOUT_JOBS sets how many at once.
jobs_max=${LAYOUT_JOBS:-3}
port=${PORT:-3092}; rc=0; logs=$(mktemp -d)
for d in "${decks[@]}"; do
  [ -f "presentations/$d/slides.md" ] || continue
  while [ "$(jobs -rp | wc -l)" -ge "$jobs_max" ]; do sleep 1; done
  LAYOUT_PIDFILE=$pidfile PORT=$port node scripts/layout-check.mjs "presentations/$d" "${out[@]}" >"$logs/${d//\//_}.log" 2>&1 &
  pids+=($!)
  port=$((port + 2))
done
for p in "${pids[@]:-}"; do [ -n "$p" ] && { wait "$p" || rc=1; }; done
cat "$logs"/*.log 2>/dev/null
rm -rf "$logs"
exit $rc
