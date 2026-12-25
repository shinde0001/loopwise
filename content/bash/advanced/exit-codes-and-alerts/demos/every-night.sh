#!/bin/bash
# Ten nights. The disk is full from night 3 to night 9.
nights=(0 0 1 1 1 1 1 1 1 0)
every=0
change=0
last=0
for status in "${nights[@]}"; do
  if (( status != 0 )); then
    every=$((every + 1))
  fi
  if (( (status == 0) != (last == 0) )); then
    change=$((change + 1))
  fi
  last=$status
done
echo "an alert for every bad night: $every alerts"
echo "an alert for every change: $change alerts"
