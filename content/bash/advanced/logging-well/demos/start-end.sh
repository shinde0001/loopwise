#!/bin/bash
# A fake clock in seconds, so that the output is the same every time.
clock=$(date -u -d '2026-06-04 03:00:00' +%s)
log() {
  printf '%s %-5s job=backup %s\n' "$(date -u -d "@$clock" +%H:%M:%S)" "$1" "$2"
}
started=$clock
log INFO 'event=start'
clock=$((clock + 720))
log INFO "event=end status=0 seconds=$((clock - started))"
