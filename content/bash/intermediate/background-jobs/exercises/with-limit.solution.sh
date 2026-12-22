#!/bin/bash
# Each line: a branch and the seconds its server needs.
branches=()
pids=()
while read -r branch seconds; do
  timeout 0.3 sleep "$seconds" &
  pids+=($!)
  branches+=("$branch")
done

for i in "${!pids[@]}"; do
  if wait "${pids[i]}"; then
    echo "${branches[i]} ok"
  else
    echo "${branches[i]} too slow"
  fi
done
