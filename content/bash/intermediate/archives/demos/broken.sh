#!/bin/bash
tar -czf good.tar.gz books logs
head -c 60 good.tar.gz > broken.tar.gz
for archive in good.tar.gz broken.tar.gz; do
  if tar -tzf "$archive" > /dev/null 2>&1; then
    echo "$archive: readable"
  else
    echo "$archive: DAMAGED"
  fi
done
