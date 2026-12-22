#!/bin/bash
read -r name
count=$(grep -c "$name;" loans.csv)
if [[ $count -eq 0 ]]; then
  echo "no loans"
elif [[ $count -gt 2 ]]; then
  echo "over the limit: $count"
else
  echo "fine: $count"
fi
