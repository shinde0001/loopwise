#!/bin/bash
# Back up the member list and write down what happened.
set -euo pipefail

logfile=backup.log
log() {
  echo "$1: ${*:2}" | tee -a "$logfile" >&2
}
trap 'log INFO "end, status $?"' EXIT

log INFO "start"
mkdir -p backup
cp members.txt backup/
log INFO "copied $(wc -l < backup/members.txt) names"
