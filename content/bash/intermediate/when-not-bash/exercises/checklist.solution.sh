#!/bin/bash
set -u
printf 'a\nb\n' > 'two lines.txt'
: > empty.txt
# Each input line is a file name. Report on each one.
status=0
while IFS= read -r name; do
  if [[ ! -f $name ]]; then
    echo "report: no file $name" >&2
    status=1
  elif [[ ! -s $name ]]; then
    echo "$name: empty"
  else
    echo "$name: $(grep -c . "$name") lines"
  fi
done
exit "$status"
