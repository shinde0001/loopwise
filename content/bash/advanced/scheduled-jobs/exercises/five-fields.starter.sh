#!/bin/bash
# Each input line is one line of a crontab.
while IFS= read -r line; do
  echo "line: $line"
done
