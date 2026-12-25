#!/bin/bash
# Pack the logs of five branches, at most two at a time, and report in a fixed order.
for b in harbour hill park oak; do
  mkdir -p "branches/$b"
  cp logs/*.log "branches/$b/"
done
mkdir -p out

branches=(harbour hill park river oak)
limit=2
running=0
for b in "${branches[@]}"; do
  if (( running >= limit )); then
    wait -n
    running=$((running - 1))
  fi
  { tar -czf "out/$b.tar.gz" -C branches "$b" 2> /dev/null; echo "$?" > "out/$b.status"; } &
  running=$((running + 1))
done
wait

for b in "${branches[@]}"; do
  if [[ $(< "out/$b.status") == 0 ]]; then
    echo "$b: $(tar -tzf "out/$b.tar.gz" | wc -l) entries"
  else
    echo "$b: failed"
  fi
done
