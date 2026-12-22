#!/bin/bash
# One number of minutes on each line. Empty lines do not count.
awk 'NF > 0 { sum += $1; n++ } END { if (n > 0) print sum / n; else print "no data" }'
