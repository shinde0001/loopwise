#!/bin/bash
# Yesterday's counts, sorted by branch. Leave these lines as they are.
printf '%s\n' 'centre 3' 'harbour 2' 'hill 4' 'river 1' 'station 2' > counts-yesterday.txt
# The input is today's log: one line for each loan. The branch is the third field.
awk '{ n[substr($3, 8)]++ } END { for (b in n) print b, n[b] }' | sort > counts-today.txt
cat counts-today.txt
