#!/bin/bash
# Today. Leave this line as it is.
today=2026-06-28
# Each input line is the day of one backup, oldest first.
while read -r day; do
  echo "keep $day"
done
