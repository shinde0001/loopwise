#!/bin/bash
check() { sleep 0.1; [[ $1 != Harbour ]]; }

branches=(Main Harbour Hill)
pids=()
for branch in "${branches[@]}"; do
  check "$branch" &
  pids+=($!)
done

failed=0
for i in "${!pids[@]}"; do
  if wait "${pids[i]}"; then
    echo "${branches[i]}: ok"
  else
    echo "${branches[i]}: FAILED"
    failed=$((failed + 1))
  fi
done
echo "failed: $failed"
