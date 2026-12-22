#!/bin/bash
# Which kind of book is out most often?
cut -d ';' -f 3 loans.csv > kinds.txt
sort kinds.txt > sorted.txt
uniq -c sorted.txt > counts.txt
sort -n -r counts.txt
