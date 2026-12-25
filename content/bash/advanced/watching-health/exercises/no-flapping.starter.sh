#!/bin/bash
# Each input line is one reading of the disk, in percent.
while read -r use; do
  if (( use >= 90 )); then
    echo "ALERT disk at $use%"
  fi
done
