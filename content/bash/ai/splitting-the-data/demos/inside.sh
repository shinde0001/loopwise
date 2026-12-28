#!/bin/bash
# Which part does each line go to? Eight lines, cut at 4 and 6.
printf 'a\nb\nc\nd\ne\nf\ng\nh\n' > shuffled.txt
line_number=0
while IFS= read -r line; do
  line_number=$((line_number + 1))
  if [[ $line_number -le 4 ]]; then
    part="train"
  elif [[ $line_number -le 6 ]]; then
    part="validation"
  else
    part="test"
  fi
  echo "$line -> $part"
done < shuffled.txt
