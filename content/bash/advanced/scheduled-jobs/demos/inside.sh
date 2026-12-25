#!/bin/bash
fields=('30' '*' '*/15' '75')
for f in "${fields[@]}"; do
  if [[ $f == '*' ]]; then
    kind='every minute'
  elif [[ $f == '*/'* ]]; then
    kind="every ${f#*/} minutes"
  elif (( f <= 59 )); then
    kind="minute $f"
  else
    kind='impossible'
  fi
  echo "$f: $kind"
done
