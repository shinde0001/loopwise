#!/bin/bash
# Which loans have a problem? Print the number and the reason.
cat > loans.csv <<'DATA'
id;branch;title;subject;days
211;harbour;Water;science;12
213;park;Ten Bridges;;44
214;oak;The Night Sky;science;-3
215;river;Bread and Salt;history;abc
219;hill;The Long River;novel;21
DATA
awk -F';' 'NR > 1 && $4 == "" { print $1 ": no subject" }
           NR > 1 && $5 !~ /^[0-9]+$/ { print $1 ": days is not only digits" }' loans.csv
