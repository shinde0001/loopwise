#!/bin/bash
# Hill's loan export: keep the columns that the AI tool needs, with the subject first.
cat > loans-hill.csv <<'DATA'
id;date;branch;member;title;subject;days
101;2026-03-02;hill;Amara;Water;science;12
102;2026-03-02;hill;Luis;Blue Hour;novel;31
103;2026-03-03;hill;Chen;The Night Sky;science;5
104;2026-03-05;hill;Dana;Ten Bridges;history;44
105;2026-03-06;hill;Emil;The Long River;novel;17
106;2026-03-09;hill;Farah;How Bees Think;science;14
DATA
echo "--- cut keeps the order of the file"
cut -d';' -f5,6 loans-hill.csv | head -n 3
echo "--- awk puts the subject first"
awk -F';' -v OFS=';' 'NR > 1 { print $6, $5 }' loans-hill.csv > train.csv
head -n 3 train.csv
echo "lines in train.csv: $(wc -l < train.csv)"
