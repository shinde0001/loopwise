#!/bin/bash
# Makes a log with as many lines as the input says. Leave these lines as they are.
read -r n
awk -v n="$n" 'BEGIN { for (i = 0; i < n; i++) printf "2026-06-04T%02d:%02d:%02dZ %s branch=b%d\n", 2 + int(i / 3600), int(i % 3600 / 60), i % 60, (i % 997 == 13 ? "ERROR" : "INFO "), i % 5 }' > big.log
# Your lines come here.
echo "lines: $(wc -l < big.log)"
echo "first: $(head -n 1 big.log)"
echo "last: $(tail -n 1 big.log)"
echo "errors: $(grep -c ' ERROR ' big.log)"
