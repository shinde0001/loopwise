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
mapfile -t names
printf '%s\n' "${names[@]}" |
  xargs -P 3 -I{} sh -c 'wc -l < "branches/$1/loans.csv" > "out/$1.txt"' _ {}
for name in "${names[@]}"; do
  echo "$name: $(< "out/$name.txt") lines"
done
