#!/bin/bash
printf 'a\nb\n' > 'two lines.txt'
: > empty.txt
# Each input line is a file name. Report on each one.
while read name; do
  echo $name: $(grep -c . $name) lines
done
