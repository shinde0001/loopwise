#!/bin/bash
# Loan lines arrive on standard input as id;branch;title;subject;days (no header).
# Give each bad loan ONE reason, the first check that fails, in this order:
#   fields   the line does not have 5 fields
#   branch   the branch is not harbour, hill, oak, park or river
#   subject  the subject is empty
#   days     days is not a whole number from 1 to 90
# Print REASON: N for each reason that happened, in alphabetical order of the reason.
# Print nothing when all loans are good.
awk -F';' '
  NF != 5 { why = "fields" }
  NF == 5 && $2 !~ /^(harbour|hill|oak|park|river)$/ { why = "branch" }
  NF == 5 && why == "" && $4 == "" { why = "subject" }
  NF == 5 && why == "" && !($5 ~ /^[0-9]+$/ && $5 >= 1 && $5 <= 90) { why = "days" }
  { if (why != "") count[why]++; why = "" }
  END { for (r in count) print r ": " count[r] }
' | sort
