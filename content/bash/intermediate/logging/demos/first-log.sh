#!/bin/bash
mkdir -p backup
log() {
  echo "$1: ${*:2}" >> job.log
}

log INFO "start"
if ! cp loan.csv backup/ 2> /dev/null; then
  log ERROR "cannot copy loan.csv"
fi
log INFO "end"

cat job.log
