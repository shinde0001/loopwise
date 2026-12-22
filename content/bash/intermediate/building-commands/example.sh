#!/bin/bash
# Search the loans, with options chosen by settings
ignore_case=yes
numbers=yes
cmd=(grep)
if [[ $ignore_case == yes ]]; then cmd+=(-i); fi
if [[ $numbers == yes ]]; then cmd+=(-n); fi
cmd+=(-- 'blue hour' loans.csv)
"${cmd[@]}"
