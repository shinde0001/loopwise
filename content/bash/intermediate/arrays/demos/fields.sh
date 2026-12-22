#!/bin/bash
head -n 2 loans.csv | tail -n 1 > row.txt
IFS=';' read -r -a fields < row.txt
echo "Parts: ${#fields[@]}"
echo "Title: ${fields[1]}"
printf '[%s]\n' "${fields[@]}"
