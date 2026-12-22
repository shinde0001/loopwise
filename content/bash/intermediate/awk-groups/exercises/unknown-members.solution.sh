#!/bin/bash
cat > members.txt <<'LIST'
Amara
Luis
Chen
LIST
# The loans (name;title) arrive on standard input. "-" means standard input.
awk -F ';' 'NR == FNR { member[$1] = 1; next } !($1 in member) { n[$1]++ } END { for (x in n) print x, n[x] }' members.txt - | sort
