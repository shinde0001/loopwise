#!/bin/bash
# Prepare the backup folder. It is safe to run again and again.
set -euo pipefail

mkdir -p backup/harbour
list=backup/branches.txt
touch "$list"
if ! grep -qxF 'harbour' "$list"; then
  echo 'harbour' >> "$list"
fi
ln -sfn harbour backup/latest
wc -l < "$list"
