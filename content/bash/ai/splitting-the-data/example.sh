#!/bin/bash
# 40 loans, sorted by subject. Shuffle them with a fixed rule, then cut them into three files.
cat > titles.txt <<'DATA'
history;Bread and Salt
history;Ten Bridges
novel;A Winter in Oslo
novel;Blue Hour
novel;Glass Harbour
novel;The Last Lighthouse
novel;The Long River
science;How Bees Think
science;The Night Sky
science;Water
DATA
awk -F';' '{ s[NR] = $1; t[NR] = $2 } END { for (i = 1; i <= 40; i++) { k = (i * 7) % 10 + 1; print s[k] ";" t[k] ";" (i * 13) % 40 + 1 } }' titles.txt | sort > loans.csv
total=$(wc -l < loans.csv)
echo "loans: $total"
awk '{ print (NR * 37) % 101 ";" $0 }' loans.csv | sort -t';' -k1,1n | cut -d';' -f2- > shuffled.csv
awk -v n="$total" 'BEGIN { a = int(n * 60 / 100); b = a + int(n * 20 / 100) }
  NR <= a { print > "train.csv"; next }
  NR <= b { print > "validation.csv"; next }
  { print > "test.csv" }' shuffled.csv
for part in train validation test; do
  echo "$part: $(wc -l < "$part.csv") lines, subjects: $(cut -d';' -f1 "$part.csv" | sort | uniq -c | sed 's/^ *//; s/ /x /' | tr '\n' ' ')"
done
echo "lines that are in two parts: $(sort train.csv validation.csv test.csv | uniq -d | wc -l)"
