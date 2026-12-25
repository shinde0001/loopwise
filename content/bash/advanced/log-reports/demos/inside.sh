#!/bin/bash
printf '%s\n' 'centre 1180 1204' 'harbour 90 87' 'hill 312 312' > both.txt
while read -r branch yesterday today; do
  change=$((today - yesterday))
  if (( change > 0 )); then
    note="+$change"
  elif (( change < 0 )); then
    note="$change"
  else
    note='same'
  fi
  echo "$branch $today ($note)"
done < both.txt
