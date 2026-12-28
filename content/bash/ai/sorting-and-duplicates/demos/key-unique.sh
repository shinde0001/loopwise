#!/bin/bash
# The same loan number twice, with different days. Which line stays?
cat > loans.csv <<'DATA'
301;hill;Water;science;12
302;hill;Blue Hour;novel;31
301;hill;Water;science;99
DATA
echo "--- sort -u: whole lines, so both stay"
sort -u loans.csv
echo "--- sort -u -t';' -k1,1: one line for each number"
sort -u -t';' -k1,1 loans.csv
