#!/bin/bash
mkdir inbox
touch 'inbox/two
lines.txt'
echo "Counted by lines: $(find inbox -type f | wc -l)"
shopt -s nullglob
files=(inbox/*)
echo "Counted by wildcard: ${#files[@]}"
