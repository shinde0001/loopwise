#!/bin/bash
echo "1:"
grep ';novel;' loans.csv | head -n 2
echo "2:"
grep ';novel;' loans.csv | cut -d ';' -f 2 | head -n 2
echo "3:"
grep ';novel;' loans.csv | cut -d ';' -f 2 | sort | head -n 2
