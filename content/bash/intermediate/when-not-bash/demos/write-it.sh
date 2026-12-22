#!/bin/bash
total=$(tail -n +2 loans.csv | awk -F ';' '{ s += $4 } END { print s }')
count=$(tail -n +2 loans.csv | grep -c .)
echo "average days: $((total / count))"
