#!/bin/bash
# Each line of the input is a pattern such as *.jpg
mkdir inbox
touch 'inbox/a.jpg' 'inbox/b c.png' 'inbox/d.txt' 'inbox/e.jpg'

names=()
while IFS= read -r pattern; do
    if (( ${#names[@]} > 0 )); then
        names+=(-o)
    fi
    names+=(-name "$pattern")
done
args=(inbox -type f)
if (( ${#names[@]} > 0 )); then
    args+=('(' "${names[@]}" ')')
fi
find "${args[@]}" | sort
