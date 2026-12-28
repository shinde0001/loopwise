#!/bin/bash
# Loan lines arrive on standard input: id;branch;title;subject;days
# Print LOANNUMBER: N for each loan number that appears more than once, with N
# the number of times. Sort the loan numbers as numbers, smallest first.
cut -d';' -f1 | sort -n | uniq -c | awk '$1 > 1 { print $2 ": " $1 }'
