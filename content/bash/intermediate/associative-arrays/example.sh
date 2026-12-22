#!/bin/bash
# How many loans does each member have?
tail -n +2 loans.csv > loans.tmp
declare -A count
while IFS=';' read -r member _; do
    count[$member]=$(( ${count[$member]:-0} + 1 ))
done < loans.tmp
for member in "${!count[@]}"; do
    echo "$member: ${count[$member]}"
done | sort
