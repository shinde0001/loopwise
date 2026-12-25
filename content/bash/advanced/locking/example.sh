#!/bin/bash
# Another run of the backup holds the lock right now.
exec 8> backup.lock
flock 8
# This run tries the same lock, and gives up at once if it is taken.
(
  if ! flock -n 9; then
    echo 'busy: another backup is running, skipped'
    exit 0
  fi
  echo 'backup: working'
) 9> backup.lock
echo "status: $?"
