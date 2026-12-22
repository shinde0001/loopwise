#!/bin/bash
awk -F ';' '
  NR > 1 { days += $4 }
  END { print days }
' loans.csv
