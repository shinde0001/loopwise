#!/bin/bash
double() { echo $(( $1 + $1 )); }
failed=0
for case in '2 4' '5 10' '0 1'; do
  read -r input expected <<< "$case"
  actual=$(double "$input")
  if [[ $actual != "$expected" ]]; then
    failed=$((failed + 1))
  fi
done
echo "failed: $failed"
