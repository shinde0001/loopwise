#!/bin/bash
# Each line of input: branch;days
printf '%-8s%6s%8s\n' Branch Loans Average
awk -F ';' '{ n[$1]++; d[$1] += $2 } END { for (b in n) printf "%-8s%6d%8.1f\n", b, n[b], d[b] / n[b] }' | sort
