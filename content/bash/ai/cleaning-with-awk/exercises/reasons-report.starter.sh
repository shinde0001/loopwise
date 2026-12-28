#!/bin/bash
# Loan lines arrive on standard input as id;branch;title;subject;days (no header).
# Give each bad loan ONE reason, the first check that fails, in this order:
#   fields   the line does not have 5 fields
#   branch   the branch is not harbour, hill, oak, park or river
#   subject  the subject is empty
#   days     days is not a whole number from 1 to 90
# Print REASON: N for each reason that happened, in alphabetical order of the reason.
# Print nothing when all loans are good.
cat
