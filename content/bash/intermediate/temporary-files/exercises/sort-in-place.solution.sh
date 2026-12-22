#!/bin/bash
set -euo pipefail
cat > list.txt
new=$(mktemp list.txt.XXXXXX)
trap 'rm -f "$new"' EXIT
sort -u list.txt > "$new"
mv "$new" list.txt
cat list.txt
