#!/bin/bash
dry=yes
run() {
  if [[ $dry == yes ]]; then
    printf 'would run:'
    printf ' %q' "$@"
    echo
  else
    "$@"
  fi
}

run mkdir -p archive
run cp todo.txt "archive/my todo.txt"
run mv old/report-2023.txt archive/
ls
