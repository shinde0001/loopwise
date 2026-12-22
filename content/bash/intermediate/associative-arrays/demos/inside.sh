#!/bin/bash
declare -A seen
for name in Luis Chen Luis; do
    seen[$name]=$(( ${seen[$name]:-0} + 1 ))
done
echo "Different names: ${#seen[@]}"
