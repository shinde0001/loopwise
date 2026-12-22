#!/bin/bash
# Look up the loans of any member.
read -p "Member: " -r member
count="$(grep -c "$member;" loans.csv)"
echo "$member has $count loans."
grep "$member;" loans.csv | cut -d ';' -f 2
