#!/bin/bash
awk -F ';' '
  NR > 1 { total[$1] += $4 }
  END { for (name in total) print total[name], name }
' loans.csv | sort -n -r
