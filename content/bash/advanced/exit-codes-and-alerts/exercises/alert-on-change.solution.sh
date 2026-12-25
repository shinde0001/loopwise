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
  last=$(cat last-status)
  if (( status != 0 && last == 0 )); then
    send_alert "$night" "the backup failed with status $status"
  elif (( status == 0 && last != 0 )); then
    send_alert "$night" 'the backup works again'
  fi
  echo "$status" > last-status
done
if (( $(cat last-status) == 0 )); then
  echo 'state: good'
else
  echo 'state: bad'
fi
