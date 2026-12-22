#!/bin/bash
find old -type f -print0 | sort -z > list0
files=()
while IFS= read -r -d '' f; do
    files+=("$f")
done < list0
echo "Files: ${#files[@]}"
printf '[%s]\n' "${files[@]}"
