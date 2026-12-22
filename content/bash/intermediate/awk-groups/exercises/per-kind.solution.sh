#!/bin/bash
# Loans arrive as name;title;kind;days, without a heading.
awk -F ';' '{ n[$3]++ } END { for (k in n) print k, n[k] }' | sort
