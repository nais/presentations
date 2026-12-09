#!/usr/bin/env bash
# Guards in the layout check: a slide that never settles gives a timeout finding,
# and killing the check leaves no Chrome or Slidev server behind.
set -u
cd "$(dirname "$0")/../.."
bin=$(ls -d presentations/*/node_modules/.bin | head -1)
export PATH="$PWD/$bin:$PATH"
fail=0

# 1) Timeout is a finding with deck, slide and click, and a non-zero exit.
out=$(PORT=${PORT:-4995} SETTLE_MS=300 STEP_TIMEOUT_MS=5000 FIRST_LOAD_TIMEOUT_MS=5000 DECK_TIMEOUT_MS=60000 node scripts/layout-check.mjs scripts/test/fixture-hang) &&
  { echo "FAIL: check passed a slide that never settles"; fail=1; }
echo "$out"
echo "$out" | grep -q 'fixture-hang slide 1 klikk 0: tidsavbrudd etter 5s' ||
  { echo "FAIL: no timeout finding for slide 1"; fail=1; }

# 2) Killing the wrapper stops Chrome and Slidev too.
port=4997
PORT=$port bash scripts/layout-check.sh ../scripts/test/fixture-hang >/dev/null 2>&1 &
wrapper=$!
for _ in $(seq 60); do pgrep -f "remote-debugging-port=$((port + 1))" >/dev/null && break; sleep 0.5; done
pgrep -f "remote-debugging-port=$((port + 1))" >/dev/null || { echo "FAIL: Chrome never started"; fail=1; }
kill -TERM "$wrapper"; wait "$wrapper" 2>/dev/null
sleep 2
left=$(pgrep -f "remote-debugging-port=$((port + 1))|slidev.* --port $port")
[ -z "$left" ] || { echo "FAIL: processes left after kill: $left"; kill $left 2>/dev/null; fail=1; }

[ $fail = 0 ] && echo ok
exit $fail
