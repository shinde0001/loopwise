#!/bin/bash
# The state of the last night: 0 for good, anything else for bad.
echo 0 > last-status
send_alert() {
  echo "ALERT to Ines: $1"
}
for status in 0 1 1 0; do
  last=$(cat last-status)
  if (( status != 0 && last == 0 )); then
    send_alert "the backup failed with status $status"
  elif (( status == 0 && last != 0 )); then
    send_alert 'the backup works again'
  fi
  echo "$status" > last-status
done
