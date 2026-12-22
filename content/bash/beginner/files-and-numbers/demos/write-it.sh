#!/bin/bash
file="members.txt"
if [[ -f $file ]]; then
  echo "$file: $(wc -l < "$file") lines"
else
  echo "$file: not found"
fi
