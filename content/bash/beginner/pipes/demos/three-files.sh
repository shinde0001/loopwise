#!/bin/bash
cut -d ';' -f 1 loans.csv > names.txt
sort names.txt > sorted.txt
uniq -c sorted.txt
