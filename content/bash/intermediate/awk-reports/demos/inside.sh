#!/bin/bash
for limit in 10 20 40; do
  found=$(awk -F ';' -v limit="$limit" 'NR > 1 && $4 > limit { n++ } END { print n + 0 }' loans.csv)
  echo "over $limit days: $found"
done
