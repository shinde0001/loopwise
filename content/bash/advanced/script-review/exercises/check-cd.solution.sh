#!/bin/bash
# Two folders with old reports, and a file here that must stay. Leave these lines as they are.
mkdir -p reports spare
touch reports/a.old reports/b.txt spare/c.old keep.old

IFS= read -r folder
(
  if ! cd -- "$folder" 2> /dev/null; then
    echo "no such folder: $folder"
    exit 1
  fi
  rm -f -- *.old
  echo "removed in $folder"
)
echo "left here: $(ls -- *.old 2> /dev/null)"
