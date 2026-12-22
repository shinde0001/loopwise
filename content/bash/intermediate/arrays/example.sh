#!/bin/bash
# The waiting list for the reading room
queue=('Mary Ann' 'Luis' 'Chen')
queue+=('Dana Lee')
echo "Waiting: ${#queue[@]}"
echo "Next: ${queue[0]}"
unset 'queue[0]'
queue=("${queue[@]}")
printf -- '- %s\n' "${queue[@]}"
