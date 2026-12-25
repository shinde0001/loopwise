#!/bin/bash
(
  flock -n 9 || exit 1
  echo 'run 1: working'
  # 9>&- closes number 9 for the helper only.
  sleep 0.3 9>&- &
  echo 'run 1: finished'
) 9> job.lock
if flock -n job.lock true; then
  echo 'run 2: lock free'
else
  echo 'run 2: refused'
fi
wait
