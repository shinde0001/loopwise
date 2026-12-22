#!/bin/bash
echo 'grep: whole lines with a pattern'
grep ';history;' loans.csv
echo 'cut: a column as it is'
grep ';history;' loans.csv | cut -d ';' -f 2
echo 'awk: decide, calculate, arrange'
awk -F ';' '$3 == "history" { printf "%s (%.1f weeks)\n", $2, $4 / 7 }' loans.csv
