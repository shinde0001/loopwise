#!/bin/bash
check() { sleep 0.1; [[ $1 != *-down ]]; }

while read -r branch; do
  check "$branch" &
done
wait
