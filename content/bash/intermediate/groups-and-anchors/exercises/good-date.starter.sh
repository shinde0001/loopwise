#!/bin/bash
# Read one date and say whether it looks like 2026-03-31.
read -r day

if echo "$day" | grep -qE '[0-9]+-[0-9]+-[0-9]+'; then
  echo "good"
else
  echo "not good"
fi
