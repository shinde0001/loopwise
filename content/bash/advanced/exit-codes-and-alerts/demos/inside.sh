#!/bin/bash
last=0
alerts=0
for status in 0 1 75 1 0; do
  if (( (status == 0) != (last == 0) )); then
    alerts=$((alerts + 1))
  fi
  last=$status
done
echo "alerts: $alerts"
