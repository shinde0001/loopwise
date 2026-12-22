#!/bin/bash
# The name of a file arrives on standard input.
# Compare it with members.txt and print one of:
#   same    different    cannot compare

read -r file
if cmp -s members.txt "$file"; then
  echo "same"
else
  echo "different"
fi
