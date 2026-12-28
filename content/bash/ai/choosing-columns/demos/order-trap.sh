#!/bin/bash
# cut gives the fields in the order of the file, not in the order that you ask for.
line="105;2026-03-06;hill;Emil;The Long River;novel;17"
echo "-f6,5 gives:  $(echo "$line" | cut -d';' -f6,5)"
echo "-f5,6 gives:  $(echo "$line" | cut -d';' -f5,6)"
echo "awk gives:    $(echo "$line" | awk -F';' -v OFS=';' '{ print $6, $5 }')"
echo "without OFS:  $(echo "$line" | awk -F';' '{ print $6, $5 }')"
