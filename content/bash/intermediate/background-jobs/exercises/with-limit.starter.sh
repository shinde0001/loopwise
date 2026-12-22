#!/bin/bash
# Each line: a branch and the seconds its server needs.
while read -r branch seconds; do
  sleep "$seconds"
  echo "$branch ok"
done
