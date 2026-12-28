#!/bin/bash
# Cut a file that is sorted by subject, without shuffling first.
cat > loans.csv <<'DATA'
history;Bread and Salt
history;Ten Bridges
history;The Old City Walls
history;Salt Roads
novel;Blue Hour
novel;Glass Harbour
novel;The Long River
novel;The Night Train
science;Water
science;The Night Sky
DATA
head -n 6 loans.csv > train.csv
tail -n 4 loans.csv > test.csv
echo "train subjects: $(cut -d';' -f1 train.csv | sort -u | tr '\n' ' ')"
echo "test subjects:  $(cut -d';' -f1 test.csv | sort -u | tr '\n' ' ')"
