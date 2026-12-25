#!/bin/bash
# The originals and the copy. Leave these lines as they are.
mkdir -p src dest
touch src/members.txt src/titles.txt
touch dest/members.txt dest/titles.txt dest/old-plan.txt dest/draft.txt
# The input is the word dry or the word go.
read -r mode
for file in dest/*; do
  name=${file#dest/}
  if [[ -e src/$name ]]; then
    continue
  fi
  if [[ $mode == go ]]; then
    rm -- "$file"
    echo "deleted: $name"
  else
    echo "would delete: $name"
  fi
done
ls dest
