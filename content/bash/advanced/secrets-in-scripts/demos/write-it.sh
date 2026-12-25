#!/bin/bash
# The admin put the password into a file once.
mkdir -p secret
echo 'Lib-2026-night' > secret/db.pass
chmod 644 secret/db.pass

file=secret/db.pass
mode=$(stat -c '%a' "$file")
if [[ $mode != 600 && $mode != 400 ]]; then
  echo "refusing: $file has mode $mode" >&2
  exit 1
fi
IFS= read -r password < "$file"
echo "password read: ${#password} characters"
