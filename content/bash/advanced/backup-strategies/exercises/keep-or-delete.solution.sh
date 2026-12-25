#!/bin/bash
# Today. Leave this line as it is.
today=2026-06-28
# Each input line is the day of one backup, oldest first.
oldest_daily=$(date -d "$today - 6 days" +%F)
oldest_weekly=$(date -d "$today - 27 days" +%F)
while read -r day; do
  if [[ ! $day < $oldest_daily ]]; then
    echo "keep $day"
  elif [[ ! $day < $oldest_weekly ]] && (( $(date -d "$day" +%u) == 7 )); then
    echo "keep $day"
  else
    echo "delete $day"
  fi
done
