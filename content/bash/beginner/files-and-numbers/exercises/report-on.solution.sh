#!/bin/bash
touch new.txt
read -r name
if [[ ! -e $name ]]; then
  echo "missing"
elif [[ -d $name ]]; then
  echo "folder"
elif [[ ! -s $name ]]; then
  echo "empty"
else
  echo "$(wc -l < "$name") lines"
fi
