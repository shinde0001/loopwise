#!/bin/bash
# The clock of this run. Leave this line as it is.
NOW='2026-06-04 03:12:07'
# log LEVEL WORDS...: adds one line to job.log
log() {
  local level=$1
  shift
  printf '%s %-5s job=report %s\n' "$(date -u -d "$NOW" +%Y-%m-%dT%H:%M:%SZ)" "$level" "$*" >> job.log
}
# Each input line is a level and the words of one message.
while read -r level words; do
  log "$level" "$words"
done
cat job.log
