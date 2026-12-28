#!/bin/bash
# Loan lines arrive on standard input as id;branch;title;subject;days. The first line is the header.
# A loan is good when: it has 5 fields, the branch is harbour, hill, oak, park or river,
# the subject is not empty, and days is a whole number from 1 to 90.
# Print the header and the good loans, in the order of the input.
# Then print one last line: rejected: N   (N is the number of bad loans).
awk -F';' '
  NR == 1 { print; next }
  NF == 5 && $2 ~ /^(harbour|hill|oak|park|river)$/ && $4 != "" && $5 ~ /^[0-9]+$/ && $5 >= 1 && $5 <= 90 { print; next }
  { bad++ }
  END { print "rejected: " bad + 0 }
'
