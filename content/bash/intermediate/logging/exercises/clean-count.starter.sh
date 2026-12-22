#!/bin/bash
log() {
  echo "$*"
}

count_lines() {
  log "reading $1"
  wc -l < "$1"
}

read -r file
n=$(count_lines "$file")
echo "lines: $n"
