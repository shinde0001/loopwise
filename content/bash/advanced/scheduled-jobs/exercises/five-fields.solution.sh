#!/bin/bash
# Each input line is one line of a crontab.
while IFS= read -r line; do
  if [[ -z $line || $line == '#'* ]]; then
    continue
  fi
  read -r _ _ _ _ _ command <<< "$line"
  if [[ -z $command ]]; then
    echo "too short: $line"
  else
    echo "ok: $command"
  fi
done
