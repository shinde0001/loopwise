#!/bin/bash
set -euo pipefail

log() {
  echo "$1: ${*:2}" | tee -a job.log >&2
}
trap 'log INFO "end, status $?"' EXIT

log INFO "start"
mkdir -p backup
cp members.txt todo.txt backup/
log INFO "copied 2 files"
