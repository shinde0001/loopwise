#!/bin/bash
# The branch folders. Leave these lines as they are.
for b in harbour hill park oak; do
  mkdir -p "branches/$b"
done
cp loans.csv branches/harbour/
head -n 6 loans.csv > branches/hill/loans.csv
head -n 3 loans.csv > branches/park/loans.csv
mkdir -p out

echo 0 > total.txt
# add N: adds N to the number in total.txt. Many jobs call it at the same time.
add() {
  local n
  {
    flock 9
    n=$(< total.txt)
    echo $((n + $1)) > total.txt
  } 9> total.lock
}

for b in harbour hill park; do
  add "$(tail -n +2 "branches/$b/loans.csv" | wc -l)" &
done
wait
echo "loans in all branches: $(< total.txt)"
