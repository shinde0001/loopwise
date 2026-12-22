#!/bin/bash
file="todo.txt"
if [[ -s $file ]]; then
  lines=$(wc -l < "$file")
  if [[ $lines -gt 3 ]]; then
    size="long"
  else
    size="short"
  fi
  echo "$file is $size"
fi
