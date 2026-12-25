#!/bin/bash
# Each input line is the exit status of one run.
while read -r status; do
  case $status in
    0) echo "$status: done" ;;
    1) echo "$status: failed" ;;
    2) echo "$status: used wrongly" ;;
    75) echo "$status: busy, try later" ;;
    127) echo "$status: command not found" ;;
    *)
      if (( status > 128 )); then
        echo "$status: killed by signal $((status - 128))"
      else
        echo "$status: failed with $status"
      fi
      ;;
  esac
done
