#!/bin/bash
# The backup last ran on this day. Leave this line as it is.
echo '2026-06-05' > last-run
# Each input line is a day on which the computer was switched on.
while read -r today; do
  if [[ $(cat last-run) < $today ]]; then
    echo "$today: running the backup"
    echo "$today" > last-run
  else
    echo "$today: nothing missed"
  fi
done
echo "last run: $(cat last-run)"
