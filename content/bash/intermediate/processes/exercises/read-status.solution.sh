#!/bin/bash
while read -r status; do
  if (( status == 0 )); then
    echo 'done'
  elif (( status == 124 )); then
    echo 'too slow'
  elif (( status > 128 )); then
    echo "signal $(kill -l "$status")"
  else
    echo "error $status"
  fi
done
