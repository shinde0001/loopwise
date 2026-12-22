#!/bin/bash
# Move the drafts in old to a safe folder
shopt -s nullglob
drafts=(old/*.tmp)
mkdir -p drafts
for f in "${drafts[@]}"; do
    mv -- "$f" drafts/
    echo "Moved: [${f##*/}]"
done
echo "Total: ${#drafts[@]}"
