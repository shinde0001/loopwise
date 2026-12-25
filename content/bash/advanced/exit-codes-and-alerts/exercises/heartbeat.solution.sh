#!/bin/bash
# The backup wrote the time of its last success. Leave this line as it is.
echo '2026-06-04 03:12' > last-success
# Each input line is the time at which the check runs.
while read -r now; do
  last=$(date -u -d "$(cat last-success)" +%s)
  hours=$(( ($(date -u -d "$now" +%s) - last) / 3600 ))
  if (( hours > 26 )); then
    echo "$now: ALERT, no success for $hours hours"
  else
    echo "$now: fine, last success $hours hours ago"
  fi
done
