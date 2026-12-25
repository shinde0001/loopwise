#!/bin/bash
# Another run holds the lock.
exec 8> job.lock
flock 8
if ! flock -w 0.2 job.lock true; then
  echo 'waited 0.2 seconds: still busy, giving up'
fi
# The other run ends, and its lock goes with it.
exec 8>&-
flock -w 0.2 job.lock echo 'free now: working'
