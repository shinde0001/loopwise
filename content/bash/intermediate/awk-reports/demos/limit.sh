#!/bin/bash
limit=30
awk -F ';' -v limit="$limit" 'NR > 1 && $4 > limit { print $1, $4 }' loans.csv
