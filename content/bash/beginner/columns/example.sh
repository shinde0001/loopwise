#!/bin/bash
# Titles and days from the loan list
cut -d ';' -f 2 loans.csv
echo '---'
cut -d ';' -f 1,4 loans.csv
