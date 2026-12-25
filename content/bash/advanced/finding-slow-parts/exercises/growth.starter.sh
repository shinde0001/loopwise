#!/bin/bash
cat > tidy.sh <<'END'
while IFS= read -r line; do
  echo "$line" | cut -d';' -f2 | tr '[:lower:]' '[:upper:]'
done
END
seq 20 | sed 's/.*/row;item &;x/' > rows.txt

# Count the programs of tidy.sh for the first 10 and the first 20 lines of rows.txt.
for n in 10 20; do
  head -n "$n" rows.txt | bash tidy.sh > /dev/null
  echo "$n lines: ? programs"
done
