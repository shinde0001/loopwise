#!/bin/bash
# Last night's backup, then the book lists are lost. Leave these lines as they are.
tar -czf backup.tar.gz books
rm books/*.txt
# The input is the name of the list to bring back, such as novels.txt.
read -r name
if tar -xzf backup.tar.gz "books/$name" 2> /dev/null; then
  echo "back: $name"
else
  echo "not in the backup: $name"
fi
ls books
