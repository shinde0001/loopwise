#!/bin/bash
check() { sleep 0.1; [[ $1 != *-down ]]; }

branches=()
pids=()
while read -r branch; do
  check "$branch" &
  pids+=($!)
  branches+=("$branch")
done

failed=0
for i in "${!pids[@]}"; do
  if wait "${pids[i]}"; then
    echo "${branches[i]} ok"
  else
    echo "${branches[i]} failed"
    failed=$((failed + 1))
  fi
done
echo "failed: $failed"
