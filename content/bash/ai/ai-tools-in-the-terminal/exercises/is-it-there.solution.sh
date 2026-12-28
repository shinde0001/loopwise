#!/bin/bash
# Read tool names, one on each line. For each name print NAME: found or NAME: missing.
while read -r name; do
  if command -v "$name" > /dev/null; then
    echo "$name: found"
  else
    echo "$name: missing"
  fi
done
