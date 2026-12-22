#!/bin/bash
set -euo pipefail
new=$(mktemp members.txt.XXXXXX)
trap 'rm -f "$new"' EXIT
grep -v '^Luis$' members.txt > "$new"
chmod 644 "$new"
mv "$new" members.txt
count=$(wc -l < members.txt)
echo "members: $count"
