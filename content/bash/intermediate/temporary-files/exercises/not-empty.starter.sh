#!/bin/bash
set -euo pipefail
printf 'Amara\nLuis\n' > list.txt

new=$(mktemp list.txt.XXXXXX)
trap 'rm -f "$new"' EXIT
grep -v '^ *$' > "$new" || true
mv "$new" list.txt
cat list.txt
