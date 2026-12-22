#!/bin/bash
cut -d ';' -f 1 loans.csv > names.txt
head -n 3 names.txt
cut -d ';' -f 2 loans.csv > titles.txt
head -n 3 titles.txt
