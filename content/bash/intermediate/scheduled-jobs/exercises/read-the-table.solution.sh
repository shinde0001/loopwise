#!/bin/bash
# The input holds lines of a crontab, some of them comments or empty.
while read -r minute hour _ _ _ command; do
  if [[ -z $minute || $minute == '#'* ]]; then
    continue
  fi
  echo "$hour:$minute $command"
done
