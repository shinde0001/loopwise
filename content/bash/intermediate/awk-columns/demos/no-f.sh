#!/bin/bash
echo 'Without -F:'
awk 'NR == 3 { print "[" $1 "]" }' loans.csv
echo 'With -F:'
awk -F ';' 'NR == 3 { print "[" $1 "]" }' loans.csv
