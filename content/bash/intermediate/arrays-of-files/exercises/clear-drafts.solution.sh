#!/bin/bash
# Each line of the input is the name of a file in the folder inbox.
mkdir inbox trash
while IFS= read -r name; do touch "inbox/$name"; done

shopt -s nullglob
drafts=(inbox/*.tmp)
for f in "${drafts[@]}"; do
    mv -- "$f" trash/
    echo "moved: ${f##*/}"
done
echo "Total: ${#drafts[@]}"
