#!/bin/bash
# A fake clock in seconds. Leave these lines as they are.
clock=$(date -u -d '2026-06-04 03:00:00' +%s)
log() {
  printf '%s %-5s job=backup %s\n' "$(date -u -d "@$clock" +%H:%M:%S)" "$1" "$2"
}
# Each input line is one step and how it went: ok or failed. Every step takes 60 seconds.
while read -r step result; do
  clock=$((clock + 60))
  if [[ $result == failed ]]; then
    log ERROR "event=$step"
  fi
done
