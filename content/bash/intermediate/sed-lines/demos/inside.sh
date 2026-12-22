#!/bin/bash
cat > hill.txt <<'END'
# Hill branch, list of members
name;branch;joined

Rosa;hill;2020-05-02
Chen;hill;2022-08-19
# Ilse has moved to Harbour
Samir;hill;2023-02-11

total;3
END
number=0
while IFS= read -r line; do
  number=$((number + 1))
  if [[ $line == '#'* ]]; then
    fate="removed"
  else
    fate="printed"
  fi
  echo "$number $fate"
done < hill.txt
