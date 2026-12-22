#!/bin/bash
# Paths arrive on standard input, one on each line.
# books/old list.txt becomes: old list (txt) in books

while read -r path; do
  folder="${path%/*}"
  name="${path##*/}"
  echo "${name%.*} (${name##*.}) in $folder"
done
