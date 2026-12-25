#!/bin/bash
# Two folders with old reports, and a file here that must stay. Leave these lines as they are.
mkdir -p reports spare
touch reports/a.old reports/b.txt spare/c.old keep.old

IFS= read -r folder
(
  cd "$folder"
  rm -f -- *.old
  echo "removed in $folder"
)
echo "left here: $(ls -- *.old 2> /dev/null)"
