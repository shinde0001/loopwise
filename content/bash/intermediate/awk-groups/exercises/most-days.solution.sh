#!/bin/bash
# Loans arrive as name;title;kind;days, without a heading.
awk -F ';' '{ total[$1] += $4 } END { for (n in total) print total[n], n }' | sort -n -r
