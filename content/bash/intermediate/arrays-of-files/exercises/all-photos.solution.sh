#!/bin/bash
# Each line of the input is the path of a file below the folder inbox.
mkdir inbox
while IFS= read -r path; do
    mkdir -p "inbox/$(dirname "$path")"
    touch "inbox/$path"
done

find inbox -type f -name '*.jpg' -print0 | sort -z > list0
photos=()
while IFS= read -r -d '' f; do
    photos+=("$f")
done < list0
for f in "${photos[@]}"; do
    echo "- ${f##*/}"
done
echo "Photos: ${#photos[@]}"
