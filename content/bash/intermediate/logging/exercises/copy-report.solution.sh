#!/bin/bash
log() {
  echo "$1: ${*:2}"
}

mkdir -p backup
copied=0
failed=0
log INFO "start"
while read -r file; do
  if cp "$file" backup/ 2> /dev/null; then
    copied=$((copied + 1))
    log INFO "copied $file"
  else
    failed=$((failed + 1))
    log ERROR "cannot copy $file"
  fi
done
log INFO "end: copied $copied, failed $failed"
if (( failed > 0 )); then exit 1; fi
