#!/bin/bash
# The input holds lines of a crontab, some of them comments or empty.
while read -r line; do
  echo "$line"
done
