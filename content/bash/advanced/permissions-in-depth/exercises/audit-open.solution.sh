#!/bin/bash
# Each input line holds a file name and a mode. Leave these lines as they are.
mkdir -p check
while read -r name mode; do
  touch "check/$name"
  chmod "$mode" "check/$name"
done

# The audit.
found=0
while IFS= read -r file; do
  echo "readable by others: $file"
  found=$((found + 1))
done < <(find check -type f -perm -o=r | sort)
while IFS= read -r file; do
  echo "writable by others: $file"
  found=$((found + 1))
done < <(find check -type f -perm -o=w | sort)
if (( found == 0 )); then
  echo "nothing is open to others"
fi
