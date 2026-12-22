#!/bin/bash
# Three questions that a fixed text cannot ask
echo "Times of the errors:"
grep ERROR logs/access.log | grep -oE '[0-9]+:[0-9]+'
echo "Loans of 40 to 49 days:"
grep -E ';4[0-9]' loans.csv
echo "Photos of rooms:"
find photos -type f | sort | grep -E 'room-[0-9]+\.jpg'
