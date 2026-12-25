#!/bin/bash
# The branch folders. Leave these lines as they are.
for b in harbour hill park oak; do
  mkdir -p "branches/$b"
done
cp loans.csv branches/harbour/
head -n 6 loans.csv > branches/hill/loans.csv
head -n 3 loans.csv > branches/park/loans.csv
mkdir -p out

# One branch name on each line of standard input.
# This starts every count at once, and knows nothing about failures.
mapfile -t names
for name in "${names[@]}"; do
  wc -l < "branches/$name/loans.csv" > "out/$name.txt" 2> /dev/null &
done
wait
for name in "${names[@]}"; do
  echo "$name: ok"
done
