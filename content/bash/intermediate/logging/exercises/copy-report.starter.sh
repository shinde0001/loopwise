#!/bin/bash
mkdir -p backup
while read -r file; do
  cp "$file" backup/ 2> /dev/null
done
echo "done"
