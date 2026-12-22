#!/bin/bash
set -euo pipefail
echo "old list" > list.txt
new=$(mktemp list.txt.XXXXXX)
trap 'rm -f "$new"' EXIT

echo "new list, line 1" > "$new"
echo "while writing, readers see: $(cat list.txt)"
echo "new list, line 2" >> "$new"
mv "$new" list.txt
cat list.txt
