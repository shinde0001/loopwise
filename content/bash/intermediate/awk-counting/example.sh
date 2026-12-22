#!/bin/bash
# How long are our books away?
awk -F ';' '
  NR > 1 {
    loans++
    days += $4
  }
  END {
    print "Loans:", loans
    print "Days in all:", days
    print "Average:", days / loans
  }
' loans.csv
