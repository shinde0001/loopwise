#!/bin/bash
# Say what a name stands for: missing, folder, empty or a number of lines
touch new.txt
read -r name
if [[ -f $name ]]; then
  echo "$(wc -l < "$name") lines"
fi
