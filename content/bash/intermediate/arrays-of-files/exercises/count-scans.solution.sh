#!/bin/bash
# Each line of the input is the name of a file in the scanner folder.
mkdir inbox
while IFS= read -r name; do touch "inbox/$name"; done

shopt -s nullglob
scans=(inbox/*.jpg)
echo "Scans: ${#scans[@]}"
