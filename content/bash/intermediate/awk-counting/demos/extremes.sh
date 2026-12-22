#!/bin/bash
awk -F ';' '
  NR > 1 {
    if (NR == 2 || $4 > max) { max = $4; longest = $2 }
    if (NR == 2 || $4 < min) { min = $4; shortest = $2 }
  }
  END {
    print "Longest:", longest, max
    print "Shortest:", shortest, min
  }
' loans.csv
