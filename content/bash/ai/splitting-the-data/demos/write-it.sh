#!/bin/bash
# Cut ten shuffled lines into train, validation and test, 60, 20 and 20 percent.
seq 1 10 | awk '{ print "loan-" $1 }' > shuffled.csv
total=$(wc -l < shuffled.csv)
awk -v n="$total" 'BEGIN { a = int(n * 60 / 100); b = a + int(n * 20 / 100) }
  NR <= a { print > "train.csv"; next }
  NR <= b { print > "validation.csv"; next }
  { print > "test.csv" }' shuffled.csv
for part in train validation test; do
  echo "$part: $(tr '\n' ' ' < "$part.csv")"
done
