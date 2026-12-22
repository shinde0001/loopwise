#!/bin/bash
tar -czf monday.tar.gz books
tar -czf tuesday.tar.gz logs
head -c 50 monday.tar.gz > cut.tar.gz
: > empty.tar.gz
# The input holds one archive name on each line.
while read -r archive; do
  mkdir -p restore
  tar -xzf "$archive" -C restore
done
