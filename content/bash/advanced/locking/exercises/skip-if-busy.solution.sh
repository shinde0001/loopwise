#!/bin/bash
# job N: one start of the backup. Make it use the lock backup.lock.
job() {
  (
    if ! flock -n 9; then
      echo "run $1: busy, skipped"
      exit 0
    fi
    echo "run $1: backup done"
  ) 9> backup.lock
}
# Each input line says whether another run holds the lock. Leave this loop as it is.
n=0
while read -r state; do
  n=$((n + 1))
  if [[ $state == busy ]]; then
    exec 8> backup.lock
    flock -w 1 8 || echo 'setup: your lock is still taken'
  fi
  job "$n"
  exec 8>&-
done
