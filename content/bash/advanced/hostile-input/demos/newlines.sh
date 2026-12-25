#!/bin/bash
mkdir -p drop && cd drop || exit 1
touch 'march.txt' $'two\nlines.txt'
echo "ls | while read:"
ls | while IFS= read -r f; do echo "[$f]"; done
echo "find -print0 | while read -d '':"
find . -type f -print0 | sort -z | while IFS= read -r -d '' f; do echo "[$f]"; done
