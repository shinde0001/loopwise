#!/bin/bash
# The clock of this run, fixed so that the output is the same every time.
NOW='2026-06-04 03:12:07'
log() {
  local level=$1
  shift
  printf '%s %-5s job=backup branch=hill %s\n' "$(date -u -d "$NOW" +%Y-%m-%dT%H:%M:%SZ)" "$level" "$*" >> backup.log
}
log INFO event=start
log ERROR event=copy file=loans.csv 'error="no such file"'
grep ' ERROR ' backup.log
