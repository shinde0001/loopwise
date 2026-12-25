#!/bin/bash
# Look: write down exactly what will be removed.
find old -name '*.tmp' | sort > plan.txt
echo "--- the plan"
cat plan.txt

# Somebody adds a file between the look and the act.
touch old/today.tmp

# Act: remove exactly what is in the plan, nothing else.
while IFS= read -r file; do
  rm -- "$file"
done < plan.txt
echo "--- left in old"
ls old
