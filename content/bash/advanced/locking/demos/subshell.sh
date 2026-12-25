#!/bin/bash
for run in 1 2; do
  (
    flock -n 9 || exit 1
    echo "run $run: lock taken, working"
  ) 9> job.lock
done
echo 'after the parentheses, the lock is free again'
