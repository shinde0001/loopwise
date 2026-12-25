#!/bin/bash
tar -czf backup.tar.gz books
# A fresh, empty folder with a name that nobody else uses.
dir=$(mktemp -d)
tar -xzf backup.tar.gz -C "$dir"
if diff -r books "$dir/books"; then
  echo 'restored copy equals the original'
fi
rm -r "$dir"
