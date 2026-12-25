#!/bin/bash
(
  flock -n 9 || exit 1
  echo 'run 1: working'
  # A helper sends the report in the background. It gets number 9 too.
  sleep 0.3 &
  echo 'run 1: finished'
) 9> job.lock
if flock -n job.lock true; then
  echo 'run 2: lock free'
else
  echo 'run 2: refused'
fi
wait
