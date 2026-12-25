#!/bin/bash
# Today. Leave this line as it is.
today=2026-06-10
# The input is restore.log: one line for each restore test, oldest first.
last=$(grep ' result=ok$' | tail -n 1 | cut -d' ' -f1)
if [[ -z $last ]]; then
  echo 'ALERT: no good restore test at all'
  exit 1
fi
days=$(( ($(date -u -d "$today" +%s) - $(date -u -d "$last" +%s)) / 86400 ))
echo "last good restore test: $last (days=$days)"
if (( days > 7 )); then
  echo "ALERT: no good restore test for $days days"
fi
