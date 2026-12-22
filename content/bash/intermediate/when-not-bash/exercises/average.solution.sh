#!/bin/bash
# Each input line: title;days
awk -F ';' '
  { total += $2 }
  END {
    if (NR == 0) print "no loans"
    else printf "average: %.2f\n", total / NR
  }'
