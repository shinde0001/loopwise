#!/bin/bash
line="$(tail -n +2 loans.csv | sort -t ';' -k 4 -n -r | head -n 1)"
days="$(echo "$line" | cut -d ';' -f 4)"
echo "Longest loan: $days days"
