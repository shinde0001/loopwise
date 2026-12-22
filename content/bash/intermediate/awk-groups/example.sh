#!/bin/bash
# Loans and days for each member.
awk -F ';' '
  NR > 1 {
    loans[$1]++
    days[$1] += $4
  }
  END {
    for (name in loans)
      print name ";" loans[name] ";" days[name]
  }
' loans.csv | sort
