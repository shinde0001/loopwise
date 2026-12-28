#!/bin/bash
# Is the field a number? Two ways to ask, and one way that fails.
printf '12\n-3\nabc\n7x\n0\n' > days.txt
echo "--- days < 1"
awk '$1 < 1 { print $1 }' days.txt
echo "--- days is not made of digits"
awk '$1 !~ /^-?[0-9]+$/ { print $1 }' days.txt
echo "--- both: not a number, or below 1"
awk '$1 !~ /^-?[0-9]+$/ || $1 < 1 { print $1 }' days.txt
