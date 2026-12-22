#!/bin/bash
printf 'tea\nmilk\ntea\n' > d.txt
uniq -c d.txt
echo "sorted first:"
sort d.txt > s.txt
uniq -c s.txt
