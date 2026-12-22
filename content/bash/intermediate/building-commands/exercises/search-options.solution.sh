#!/bin/bash
# Input: line 1 "yes" or "no" (ignore capitals), line 2 "yes" or "no"
# (line numbers), line 3 the text to search for.
IFS= read -r ignore
IFS= read -r numbers
IFS= read -r text

cmd=(grep)
if [[ $ignore == yes ]]; then
    cmd+=(-i)
fi
if [[ $numbers == yes ]]; then
    cmd+=(-n)
fi
cmd+=(-- "$text" loans.csv)
if ! "${cmd[@]}"; then
    echo 'Nothing found'
fi
