#!/bin/bash
# Put the member list in order, and never leave it half written.
set -euo pipefail

file=members.txt
new=$(mktemp "$file.XXXXXX")
trap 'rm -f "$new"' EXIT

sort "$file" > "$new"
chmod 644 "$new"
mv "$new" "$file"
head -n 2 "$file"
