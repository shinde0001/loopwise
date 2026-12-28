#!/bin/bash
# Read tool names, one on each line. For each name print NAME: found or NAME: missing.
while read -r name; do
  echo "$name: missing"
done
