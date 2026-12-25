#!/bin/bash
# Each input line is one reading of the disk, in percent.
high=0
while read -r use; do
  if (( use >= 90 && !high )); then
    high=1
    echo "ALERT disk at $use%"
  elif (( use < 80 && high )); then
    high=0
    echo "OK disk back at $use%"
  fi
done
