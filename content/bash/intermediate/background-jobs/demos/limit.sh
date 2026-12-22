#!/bin/bash
job() { sleep 0.1; echo "done $1" > "job$1.txt"; }

running=0
for n in 1 2 3 4 5; do
  if (( running == 2 )); then
    wait -n
    running=$((running - 1))
  fi
  job "$n" &
  running=$((running + 1))
done
wait
cat job?.txt
