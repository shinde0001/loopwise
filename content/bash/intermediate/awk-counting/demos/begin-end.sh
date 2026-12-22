#!/bin/bash
awk -F ';' '
  BEGIN { print "Loans over 30 days" }
  NR > 1 && $4 > 30 { print "- " $2; late++ }
  END { print "Found:", late }
' loans.csv
