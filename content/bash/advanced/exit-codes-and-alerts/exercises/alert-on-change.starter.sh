#!/bin/bash
# The state after the last night. Leave these lines as they are.
echo 0 > last-status
send_alert() {
  echo "ALERT night $1: $2"
}
# Each input line is the exit status of one night's backup.
night=0
while read -r status; do
  night=$((night + 1))
  if (( status != 0 )); then
    send_alert "$night" "the backup failed with status $status"
  fi
done
