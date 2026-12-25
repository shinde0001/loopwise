#!/bin/bash
level() {
  local use=$1
  if (( use >= 90 )); then
    echo CRITICAL
  elif (( use >= 80 )); then
    echo WARN
  else
    echo ok
  fi
}
for use in 50 80 89 90 99; do
  echo "$use% $(level "$use")"
done
