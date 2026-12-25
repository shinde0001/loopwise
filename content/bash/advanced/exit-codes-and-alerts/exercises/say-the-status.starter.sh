#!/bin/bash
# Each input line is the exit status of one run.
while read -r status; do
  echo "$status: done"
done
