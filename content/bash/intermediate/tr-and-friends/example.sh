#!/bin/bash
printf 'NADIA\r\nowen\r\nLuis\r\nAmara  \r\n' > harbour.txt
tr -d '\r' < harbour.txt | tr 'A-Z' 'a-z' | sed 's/ *$//' | sort -u > a.txt
tr 'A-Z' 'a-z' < members.txt | sort -u > b.txt
echo "In both lists: $(comm -12 a.txt b.txt | paste -sd ',')"
echo "New from Harbour: $(comm -23 a.txt b.txt | paste -sd ',')"
