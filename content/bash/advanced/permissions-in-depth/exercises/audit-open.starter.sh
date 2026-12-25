#!/bin/bash
# Each input line holds a file name and a mode. Leave these lines as they are.
mkdir -p check
while read -r name mode; do
  touch "check/$name"
  chmod "$mode" "check/$name"
done

# The audit.
ls check
