#!/bin/bash
# Each line of the input is the path of a file below the folder inbox.
mkdir inbox
while IFS= read -r path; do
    mkdir -p "inbox/$(dirname "$path")"
    touch "inbox/$path"
done

n=0
for f in $(find inbox -name '*.jpg' | sort); do
    echo "- ${f##*/}"
    n=$((n + 1))
done
echo "Photos: $n"
