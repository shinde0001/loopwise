#!/bin/bash
# Look at a file before working with it
read -r file
if [[ ! -f $file ]]; then
  echo "There is no file $file"
  exit 1
fi
lines=$(wc -l < "$file")
if [[ $lines -gt 10 ]]; then
  echo "$file is long: $lines lines"
else
  echo "$file is short: $lines lines"
fi
