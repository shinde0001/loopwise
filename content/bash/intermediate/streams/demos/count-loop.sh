#!/bin/bash
count=0
cat members.txt | while read -r _; do count=$((count + 1)); done
echo "with a pipe: $count"

count=0
while read -r _; do count=$((count + 1)); done < <(cat members.txt)
echo "with < <( ): $count"
