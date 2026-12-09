#!/usr/bin/env bash
# Fails if the vocabulary lint stops catching known bad terms or flags allowed names.
set -u
cd "$(dirname "$0")/../.."
out=$(scripts/lint-words.sh scripts/test/fixtures/bad-words.md) && { echo "FAIL: lint passed a bad file"; exit 1; }
want="scripts/test/fixtures/bad-words.md:1
scripts/test/fixtures/bad-words.md:2"
[ "$(echo "$out" | grep fixtures)" = "$want" ] || { echo "FAIL: got"; echo "$out"; exit 1; }
echo ok
