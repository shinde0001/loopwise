#!/bin/bash
awk -F ';' '
  NR > 1 { n[$1 ";" $3]++ }
  END { for (k in n) print k ";" n[k] }
' loans.csv | sort
