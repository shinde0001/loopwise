#!/bin/bash
# The backup writes the time of its last success. The check runs at another time.
echo '2026-06-04 03:12' > last-success
check() {
  local now=$1 last hours
  last=$(date -u -d "$(cat last-success)" +%s)
  hours=$(( ($(date -u -d "$now" +%s) - last) / 3600 ))
  if (( hours > 26 )); then
    echo "$now: ALERT, no success for $hours hours"
  else
    echo "$now: fine, last success $hours hours ago"
  fi
}
check '2026-06-04 09:00'
check '2026-06-05 09:00'
check '2026-06-06 09:00'
