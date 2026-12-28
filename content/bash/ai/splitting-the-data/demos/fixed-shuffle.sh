#!/bin/bash
# A shuffle with a fixed rule: the same order on every run, on every computer.
printf 'a\nb\nc\nd\ne\nf\ng\nh\n' > rows.txt
awk '{ print (NR * 37) % 101 ";" $0 }' rows.txt | tee keys.txt | sort -t';' -k1,1n | cut -d';' -f2 > shuffled.txt
echo "line and its key:"
tr '\n' ' ' < keys.txt
echo
echo "after sorting by the key:"
tr '\n' ' ' < shuffled.txt
echo
