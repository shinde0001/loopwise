#!/bin/bash
# Each input line: title;days
total=0
count=0
while IFS=';' read -r title days; do
  total=$((total + days))
  count=$((count + 1))
done
echo "average: $((total / count))"
