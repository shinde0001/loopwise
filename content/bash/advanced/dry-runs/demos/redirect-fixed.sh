#!/bin/bash
dry=yes
write_log() {
  if [[ $dry == yes ]]; then
    echo "would write to $1: $2"
  else
    echo "$2" > "$1"
  fi
}

write_log night.log "cleaned 2 files"
ls night.log
