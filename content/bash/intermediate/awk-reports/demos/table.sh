#!/bin/bash
awk -F ';' 'NR > 1 { printf "%-18s %3d\n", $2, $4 }' loans.csv | head -n 5
