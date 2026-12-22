#!/bin/bash
awk -F ';' 'NR > 1 { printf "%-8s|%s\n", $1, $2 }' loans.csv
