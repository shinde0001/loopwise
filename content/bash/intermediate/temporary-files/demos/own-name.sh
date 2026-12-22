#!/bin/bash
first=$(mktemp)
second=$(mktemp)
if [[ $first != "$second" && -f $first && -f $second ]]; then
  echo "two new files, with two different names"
fi
stat -c 'who may do what: %A' "$first"
rm "$first" "$second"
