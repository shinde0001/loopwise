#!/bin/bash
# Each line of the input is a pattern such as *.jpg
mkdir inbox
touch 'inbox/a.jpg' 'inbox/b c.png' 'inbox/d.txt' 'inbox/e.jpg'

args=(inbox -type f)
while IFS= read -r pattern; do
    args+=(-name "$pattern")
done
find "${args[@]}" | sort
