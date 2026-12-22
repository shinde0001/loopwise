#!/bin/bash
limit=30
echo "Single quotes, the script's variable is not seen:"
awk -F ';' 'NR > 1 && $4 > limit { n++ } END { print n }' loans.csv
echo 'Given with -v:'
awk -F ';' -v limit="$limit" 'NR > 1 && $4 > limit { n++ } END { print n }' loans.csv
