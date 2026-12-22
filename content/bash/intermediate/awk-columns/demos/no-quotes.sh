#!/bin/bash
echo 'Amara without quotes:'
awk -F ';' '$1 == Amara { print $2 }' loans.csv
echo 'Amara in double quotes:'
awk -F ';' '$1 == "Amara" { print $2 }' loans.csv
