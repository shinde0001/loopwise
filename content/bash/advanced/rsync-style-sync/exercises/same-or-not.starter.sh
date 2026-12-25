#!/bin/bash
# Files to compare. Leave these lines as they are.
printf '%s\n' Amara Luis > a.txt
printf '%s\n' Amara Luis > b.txt
printf '%s\n' Amara Chen > c.txt
: > empty.txt
# Each input line names two files.
while read -r first second; do
  echo "$first $second: ?"
done
