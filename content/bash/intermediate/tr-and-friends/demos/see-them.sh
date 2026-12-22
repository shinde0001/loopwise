#!/bin/bash
printf 'Nadia\r\nOwen\r\nLuis\r\nAmara\r\n' > harbour.txt
echo "Before:"
cat -A harbour.txt
tr -d '\r' < harbour.txt > harbour-clean.txt
echo "After:"
cat -A harbour-clean.txt
