#!/bin/bash
# Never rely on the order of this loop: sort the output
awk -F ';' 'NR > 1 { n[$1]++ } END { for (name in n) print name, n[name] }' loans.csv | sort
