#!/bin/bash
log() {
  echo "$*" >&2
}

count_lines() {
  log "reading $1"
  wc -l < "$1"
}

read -r file
n=$(count_lines "$file")
echo "lines: $n"
