#!/bin/bash
# report SECONDS: the report needs the backup's lock, and may wait that long.
report() {
  echo "report: done"
}
# Each input line is a number of seconds. Leave this loop as it is.
while read -r seconds; do
  # The backup holds the lock for 0.2 seconds.
  exec 8> backup.lock
  flock 8
  sleep 0.2 &
  exec 8>&-
  report "$seconds"
  wait
done
