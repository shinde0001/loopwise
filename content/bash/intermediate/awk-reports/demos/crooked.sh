#!/bin/bash
awk -F ';' 'NR > 1 { print $2, $4 }' loans.csv | head -n 5
