#!/bin/bash
clock=100
started=$clock
status=0
for step in copy pack check; do
  clock=$((clock + 60))
  if [[ $step == pack ]]; then
    status=1
  fi
done
echo "event=end status=$status seconds=$((clock - started))"
