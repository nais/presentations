#!/usr/bin/env bash
# Fails if the layout check misses the known errors in the fixture deck or flags its clean states.
set -u
cd "$(dirname "$0")/../.."
bin=$(ls -d presentations/*/node_modules/.bin | head -1)
out=$(PATH="$PWD/$bin:$PATH" PORT=${PORT:-4991} SETTLE_MS=800 node scripts/layout-check.mjs scripts/test/fixture-deck) && { echo "FAIL: check passed the fixture"; exit 1; }
echo "$out"
fail=0
echo "$out" | grep -q 'slide 2 click 1: footer pushed off' || { echo "FAIL: missed footer pushed off"; fail=1; }
echo "$out" | grep -q 'slide 3 click 0: outside slide' || { echo "FAIL: missed element outside slide"; fail=1; }
echo "$out" | grep -q 'slide 4 click 0: footer covered' || { echo "FAIL: missed covered footer"; fail=1; }
echo "$out" | grep -qE 'slide (1|2 click 0)' && { echo "FAIL: flagged a clean state"; fail=1; }
[ $fail = 0 ] && echo ok
exit $fail
