#!/bin/bash
# How many fields does each line have? A title with a semicolon shows up here.
cat > rows.txt <<'DATA'
211;harbour;Water;science;12
212;hill;Blue Hour;novel;31
213;park;Rain; a story;novel;44
214;oak;The Night Sky;science;5
DATA
awk -F';' '{ print NF }' rows.txt | sort | uniq -c | sed 's/^ *//'
echo "--- the lines that are not five"
awk -F';' 'NF != 5 { print NR ": " $0 }' rows.txt
