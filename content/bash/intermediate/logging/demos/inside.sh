#!/bin/bash
set -euo pipefail
copied=0
failed=0
mkdir -p backup
for file in members.txt loan.csv todo.txt; do
  if cp "$file" backup/ 2> /dev/null; then
    copied=$((copied + 1))
  else
    failed=$((failed + 1))
    echo "ERROR: cannot copy $file" >&2
  fi
done
echo "copied=$copied failed=$failed" >&2
