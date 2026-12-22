#!/bin/bash
total=0
count=0
for days in 12 31 9; do
  total=$((total + days))
  count=$((count + 1))
done
echo "whole: $((total / count))"
awk -v t="$total" -v n="$count" 'BEGIN { printf "exact: %.2f\n", t / n }'
