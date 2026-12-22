#!/bin/bash
# The names arrive on standard input, in the order of arrival.
mapfile -t queue
if (( ${#queue[@]} == 0 )); then
    echo 'Nobody is waiting'
    exit 0
fi
echo "Now: ${queue[0]}"
unset 'queue[0]'
echo "Still waiting: ${#queue[@]}"
for name in "${queue[@]}"; do
    echo "- $name"
done
