#!/bin/bash
# A log of 50000 lines: one line a second from 02:00, and now and then an error.
awk 'BEGIN { for (i = 0; i < 50000; i++) printf "2026-06-04T%02d:%02d:%02dZ %s branch=b%d\n", 2 + int(i / 3600), int(i % 3600 / 60), i % 60, (i % 9973 == 5 ? "ERROR" : "INFO "), i % 5 }' > big.log
echo "lines: $(wc -l < big.log)"
echo "errors: $(grep -c ' ERROR ' big.log)"
grep -n ' ERROR ' big.log | head -n 2
echo "errors from 07:00 to 08:00:"
awk '$1 >= "2026-06-04T07:00" && $1 < "2026-06-04T08:00"' big.log | grep ' ERROR '
