#!/bin/bash
text="$(printf 'H-1042\nanything else')"
re='^H-[0-9]{4}$'
if echo "$text" | grep -qE "$re"; then echo 'grep: good'; fi
if [[ ! $text =~ $re ]]; then echo 'Bash: not good'; fi
