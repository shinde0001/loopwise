#!/bin/bash
# Loan lines arrive on standard input: id;branch;title;subject;days
# Some loans were exported twice (the same loan number). Count each loan once.
# Print the three titles with the most loans as TITLE: N, the most first.
# When two titles have the same number, the one that comes first in the alphabet goes first.
sort -u -t';' -k1,1 | cut -d';' -f3 | sort | uniq -c | sort -k1,1nr -k2 | head -n 3 |
  sed -E 's/^ *([0-9]+) (.*)$/\2: \1/'
