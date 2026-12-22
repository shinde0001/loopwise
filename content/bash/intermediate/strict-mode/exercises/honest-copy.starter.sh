#!/bin/bash
set -euo pipefail

save() {
  cp "$1" "$2"
  echo "saved $1"
}

mkdir -p backup
while read -r file; do
  save "$file" backup/ || true
done
echo "Backup complete."
