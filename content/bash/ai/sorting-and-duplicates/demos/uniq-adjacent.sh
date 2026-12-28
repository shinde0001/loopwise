#!/bin/bash
# uniq only compares a line with the line right before it.
printf 'Water\nBlue Hour\nWater\nWater\n' > titles.txt
echo "--- uniq on the file as it is"
uniq titles.txt
echo "--- sort first, then uniq"
sort titles.txt | uniq
echo "--- sort first, then uniq -c"
sort titles.txt | uniq -c | sed 's/^ *//'
