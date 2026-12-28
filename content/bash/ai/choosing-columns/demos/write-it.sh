#!/bin/bash
# Make the training file of the Hill branch, without the personal columns.
cat > loans-hill.csv <<'DATA'
id;date;branch;member;title;subject;days
101;2026-03-02;hill;Amara;Water;science;12
102;2026-03-02;hill;Luis;Blue Hour;novel;31
103;2026-03-03;hill;Chen;The Night Sky;science;5
104;2026-03-05;hill;Dana;Ten Bridges;history;44
105;2026-03-06;hill;Emil;The Long River;novel;17
106;2026-03-09;hill;Farah;How Bees Think;science;14
DATA
awk -F';' -v OFS=';' 'NR > 1 { print $6, $5 }' loans-hill.csv > train.csv
cat train.csv
