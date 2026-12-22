#!/bin/bash
awk -F ';' '{ print $2 }' loans.csv | head -n 4
echo '---'
awk -F ';' '{ print $1, $4 }' loans.csv | head -n 3
