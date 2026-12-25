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
limit=2
running=0
for name in "${names[@]}"; do
  if (( running >= limit )); then
    wait -n
    running=$((running - 1))
  fi
  { wc -l < "branches/$name/loans.csv" > "out/$name.txt"; echo "$?" > "out/$name.status"; } 2> /dev/null &
  running=$((running + 1))
done
wait
failed=0
for name in "${names[@]}"; do
  status=$(< "out/$name.status")
  if (( status == 0 )); then
    echo "$name: ok"
  else
    echo "$name: failed (status $status)"
    failed=$((failed + 1))
  fi
done
echo "failed: $failed"
