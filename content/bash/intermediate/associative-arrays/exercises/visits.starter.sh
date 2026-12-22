#!/bin/bash
# Each line of the input is the name of a visitor at the door.
declare -A visits
while IFS= read -r name; do
    visits[$name]=1
done
for name in "${!visits[@]}"; do
    echo "$name ${visits[$name]}"
done
