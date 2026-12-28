#!/bin/bash
# What uniq -c does: remember the line before, and count while it is the same.
printf 'Blue Hour\nWater\nWater\nWater\n' > sorted.txt
previous=""
count=0
while IFS= read -r line; do
  if [[ $line == "$previous" ]]; then
    count=$((count + 1))
  else
    [[ $count -gt 0 ]] && echo "$count $previous"
    previous=$line
    count=1
  fi
done < sorted.txt
echo "$count $previous"
