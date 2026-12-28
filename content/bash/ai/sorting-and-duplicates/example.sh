#!/bin/bash
# Three exports joined into one file: find the doubles, remove them, count the loans of each title.
cat > loans-all.csv <<'DATA'
id;branch;title;subject;days
201;harbour;Water;science;12
202;harbour;Blue Hour;novel;31
203;hill;Water;science;9
204;hill;Ten Bridges;history;44
201;harbour;Water;science;12
205;park;The Night Sky;science;5
id;branch;title;subject;days
206;park;Water;science;28
207;oak;Blue Hour;novel;3
202;harbour;Blue Hour;novel;31
208;river;Bread and Salt;history;36
209;river;Water;science;14
DATA
echo "lines in the file: $(wc -l < loans-all.csv)"
grep -v '^id;' loans-all.csv | sort -u > clean.csv
echo "lines without headers and doubles: $(wc -l < clean.csv)"
echo "--- loans that were in the file twice"
grep -v '^id;' loans-all.csv | sort | uniq -d
echo "--- loans of each title, the most first"
cut -d';' -f3 clean.csv | sort | uniq -c | sort -k1,1nr -k2
