#!/bin/bash
# Each line of the input is the name of a file in the folder inbox.
mkdir inbox trash
while IFS= read -r name; do touch "inbox/$name"; done

n=0
for name in $(ls inbox); do
    mv "inbox/$name" trash/
    echo "moved: $name"
    n=$((n + 1))
done
echo "Total: $n"
