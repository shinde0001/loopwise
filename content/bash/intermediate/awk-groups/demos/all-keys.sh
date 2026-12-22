#!/bin/bash
awk -F ';' '
  NR > 1 { total[$3] += $4 }
  END {
    for (kind in total)
      print kind, total[kind]
  }
' loans.csv | sort
