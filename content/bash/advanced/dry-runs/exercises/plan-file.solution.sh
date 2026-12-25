#!/bin/bash
# File names in old arrive on standard input, one on each line.
# Step 1, the plan.
: > plan.txt
while IFS= read -r name; do
  if [[ -f old/$name ]]; then
    echo "plan: remove $name"
    echo "old/$name" >> plan.txt
  else
    echo "skip: $name is not there"
  fi
done

# Somebody adds a file between the plan and the work. Leave this line as it is.
touch old/late.tmp

# Step 2, the work.
while IFS= read -r file; do
  rm -- "$file"
  echo "removed $file"
done < plan.txt
ls old
