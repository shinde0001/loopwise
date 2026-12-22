#!/bin/bash
# Input: first lines "name;phone", then an empty line, then lines "name;title".
declare -A phone
while IFS=';' read -r who number; do
    if [[ -z $who ]]; then
        break
    fi
    phone[$who]=$number
done
missing=0
while IFS=';' read -r who title; do
    if [[ -n ${phone[$who]+set} ]]; then
        echo "$title: ${phone[$who]}"
    else
        echo "$title: no number for $who"
        missing=$(( missing + 1 ))
    fi
done
echo "Missing: $missing"
