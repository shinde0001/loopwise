#!/bin/bash
high=0
for use in 91 89 85 79 92; do
  if (( use >= 90 && !high )); then
    high=1
    echo "ALERT $use%"
  elif (( use < 80 && high )); then
    high=0
    echo "ok again $use%"
  fi
done
