#!/bin/bash
ignore_case=yes
numbers=no
if [[ $ignore_case == yes && $numbers == yes ]]; then
    grep -i -n 'water' loans.csv
elif [[ $ignore_case == yes ]]; then
    grep -i 'water' loans.csv
elif [[ $numbers == yes ]]; then
    grep -n 'water' loans.csv
else
    grep 'water' loans.csv
fi
