#!/bin/bash
# The heading has the word "days" where the other lines have a number
awk -F ';' '$4 > 30 { print $4 }' loans.csv
