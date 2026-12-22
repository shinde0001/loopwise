#!/bin/bash
set -euo pipefail

save() {
  cp "$1" "$2" || return 1
  echo "saved $1"
}

mkdir -p backup
failed=0
while read -r file; do
  save "$file" backup/ || failed=$((failed + 1))
done
if (( failed > 0 )); then
  echo "Backup failed: $failed"
  exit 1
fi
echo "Backup complete."
