#!/bin/bash
set -euo pipefail
printf 'Amara\nLuis\n' > list.txt

new=$(mktemp list.txt.XXXXXX)
trap 'rm -f "$new"' EXIT
grep -v '^ *$' > "$new" || true
if [[ -s $new ]]; then
  mv "$new" list.txt
else
  echo "refused: the new list is empty"
fi
cat list.txt
