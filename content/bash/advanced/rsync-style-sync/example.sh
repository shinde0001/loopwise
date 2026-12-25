#!/bin/bash
# Hill's lists, and the copy at Centre from last night. Then Hill adds a member.
mkdir -p hill centre
printf '%s\n' Amara Luis > hill/members.txt
printf '%s\n' Water > hill/titles.txt
cp hill/members.txt centre/
echo 'Chen' >> hill/members.txt
for file in hill/*; do
  name=${file#hill/}
  if [[ ! -e centre/$name ]]; then
    echo "new: $name"
  elif ! cmp -s "$file" "centre/$name"; then
    echo "changed: $name"
  else
    continue
  fi
  cp "$file" "centre/$name"
done
