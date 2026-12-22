#!/bin/bash
set -euo pipefail
file=todo.txt
new=$(mktemp "$file.XXXXXX")
trap 'rm -f "$new"' EXIT

grep -v 'printer' "$file" > "$new"
chmod 644 "$new"
mv "$new" "$file"
cat "$file"
ls
