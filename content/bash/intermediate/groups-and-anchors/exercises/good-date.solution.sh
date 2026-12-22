#!/bin/bash
# Read one date and say whether it looks like 2026-03-31.
read -r day

if echo "$day" | grep -qE '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$'; then
  echo "good"
else
  echo "not good"
fi
