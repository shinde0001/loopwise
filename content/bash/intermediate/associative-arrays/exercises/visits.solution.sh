#!/bin/bash
# Each line of the input is the name of a visitor at the door.
declare -A visits
while IFS= read -r name; do
    if [[ -n $name ]]; then
        visits[$name]=$(( ${visits[$name]:-0} + 1 ))
    fi
done
for name in "${!visits[@]}"; do
    echo "$name: ${visits[$name]}"
done | sort
echo "Visitors: ${#visits[@]}"
