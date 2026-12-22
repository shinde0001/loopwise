#!/bin/bash
: > empty.csv
echo 'Unguarded:'
awk '{ sum += $1 } END { print sum / NR }' empty.csv
echo 'Guarded:'
awk '{ sum += $1 } END { if (NR > 0) print sum / NR; else print "no data" }' empty.csv
