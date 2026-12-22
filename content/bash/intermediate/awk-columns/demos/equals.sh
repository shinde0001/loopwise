#!/bin/bash
echo 'With one = :'
awk -F ';' 'NR > 1 && ($4 = 3) { print $1, $4 }' loans.csv | head -n 3
echo 'With two == :'
awk -F ';' 'NR > 1 && $4 == 3 { print $1, $4 }' loans.csv
