#!/bin/bash
today=2026-06-10
oldest_daily=$(date -d "$today - 6 days" +%F)
for day in 2026-05-31 2026-06-02 2026-06-04 2026-06-07 2026-06-09; do
  if [[ ! $day < $oldest_daily ]]; then
    verdict='keep (daily)'
  elif (( $(date -d "$day" +%u) == 7 )); then
    verdict='keep (Sunday)'
  else
    verdict='delete'
  fi
  echo "$day $verdict"
done
