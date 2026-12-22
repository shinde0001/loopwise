#!/bin/bash
tar -czf monday.tar.gz books
tar -czf tuesday.tar.gz logs
head -c 50 monday.tar.gz > cut.tar.gz
: > empty.tar.gz
# The input holds one archive name on each line.
while read -r archive; do
  if [[ -s $archive ]] && tar -tzf "$archive" > /dev/null 2>&1; then
    mkdir -p restore
    tar -xzf "$archive" -C restore
    echo "restored $archive"
  else
    echo "bad $archive"
  fi
done
