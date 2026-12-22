#!/bin/bash
log() {
  echo "$*" >&2
}

count_members() {
  log "counting members.txt"
  wc -l < members.txt
}

n=$(count_members)
echo "result: $n"
