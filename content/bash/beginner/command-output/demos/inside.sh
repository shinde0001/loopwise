#!/bin/bash
file="members.txt"
count="$(wc -l < "$file")"
first="$(head -n 1 "$file")"
echo "$count members, first: $first"
