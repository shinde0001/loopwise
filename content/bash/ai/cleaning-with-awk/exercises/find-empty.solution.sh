#!/bin/bash
# Loan lines arrive on standard input as id;branch;title;subject;days (no header).
# Print the loan number of every line whose subject is empty, or has only spaces.
awk -F';' '$4 ~ /^ *$/ { print $1 }'
