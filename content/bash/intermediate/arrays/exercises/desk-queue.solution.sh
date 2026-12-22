#!/bin/bash
# Lines such as "join Mary Ann" and "serve" arrive on standard input.
queue=()
while read -r word name; do
    if [[ $word == join ]]; then
        queue+=("$name")
    elif (( ${#queue[@]} > 0 )); then
        echo "Served: ${queue[0]}"
        unset 'queue[0]'
        queue=("${queue[@]}")
    else
        echo 'Nobody to serve'
    fi
done
echo "Left: ${#queue[@]}"
