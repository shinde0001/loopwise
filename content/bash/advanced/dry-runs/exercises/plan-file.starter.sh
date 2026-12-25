#!/bin/bash
# File names in old arrive on standard input, one on each line.
# Step 1, the plan.
: > plan.txt
while IFS= read -r name; do
  echo "plan: remove $name"
  echo "old/$name" >> plan.txt
done

# Somebody adds a file between the plan and the work. Leave this line as it is.
touch old/late.tmp

# Step 2, the work.
rm -f old/*.tmp
ls old
