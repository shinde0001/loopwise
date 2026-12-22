#!/bin/bash
# Lines such as "join Mary Ann" and "serve" arrive on standard input.
queue=()
while read -r word name; do
    if [[ $word == join ]]; then
        queue=("$name")
    fi
done
echo "Left: ${#queue[@]}"
