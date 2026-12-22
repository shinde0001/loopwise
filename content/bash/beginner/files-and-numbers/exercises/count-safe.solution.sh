#!/bin/bash
read -r file
if [[ -f $file ]]; then
  wc -l < "$file"
else
  echo "No such file"
fi
