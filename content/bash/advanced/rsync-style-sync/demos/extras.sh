#!/bin/bash
mkdir -p hill centre
touch hill/members.txt hill/titles.txt
touch centre/members.txt centre/titles.txt centre/old-plan.txt
# Files in the copy that the original no longer has. First only show them.
for file in centre/*; do
  name=${file#centre/}
  if [[ ! -e hill/$name ]]; then
    echo "would delete: $name"
  fi
done
