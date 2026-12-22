#!/bin/bash
awk -F ';' 'NR > 1 { n[$1]++ } END { print n["Amara"], n["Farah"] }' loans.csv
