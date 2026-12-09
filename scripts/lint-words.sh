#!/usr/bin/env bash
# Vocabulary lint: Norwegian slides use «cluster», not «klynge», and «KI», not «AI».
# Usage: pnpm lint:words [file...]   (default: all slides.md and shared components)
set -uo pipefail
cd "$(dirname "$0")/.."
[ $# -gt 0 ] || set -- presentations/*/slides.md shared/components/*.vue
# Proper names and quoted English titles that keep «AI».
allow='Vertex AI|OpenAI|Agentic AI|Cloud and AI Development Act'
hits=$(grep -nHiE '(^|[^[:alnum:]_-])(klynge[[:alpha:]]*|AI)([^[:alnum:]_-]|$)' "$@" \
  | sed -E "s/$allow//g" \
  | grep -E '(([Kk]lynge)|(^|[^[:alnum:]_-])AI([^[:alnum:]_-]|$))' \
  | cut -d: -f1,2)
[ -z "$hits" ] && exit 0
echo "Wrong term (use «cluster» and «KI»; allowlist in $0):"
echo "$hits"
exit 1
