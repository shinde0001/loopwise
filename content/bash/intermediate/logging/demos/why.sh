#!/bin/bash
mkdir -p backup
if ! reason=$(cp loan.csv backup/ 2>&1); then
  echo "ERROR: copy failed: $reason" >> job.log
fi
cat job.log
