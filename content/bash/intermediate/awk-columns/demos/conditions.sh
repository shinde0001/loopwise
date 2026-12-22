#!/bin/bash
echo 'More than 30 days:'
awk -F ';' 'NR > 1 && $4 > 30' loans.csv
echo 'Novels of Luis:'
awk -F ';' '$1 == "Luis" && $3 == "novel" { print $2 }' loans.csv
echo 'Titles with "The":'
awk -F ';' '$2 ~ /^The / { print $2 }' loans.csv
