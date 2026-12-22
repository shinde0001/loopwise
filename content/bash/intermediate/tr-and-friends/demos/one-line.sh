#!/bin/bash
paste -sd ',' members.txt
days=$(tail -n +2 loans.csv | cut -d ';' -f 4 | paste -sd '+')
echo "$days"
echo "All days: $((days))"
