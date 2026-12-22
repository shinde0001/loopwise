#!/bin/bash
check() {
  # $1 is the name, $2 the expected value, $3 the actual value
  if [[ $2 == "$3" ]]; then
    echo "ok $1"
  else
    echo "FAIL $1: expected $2, got $3"
  fi
}
while read -r name expected actual; do
  check "$name" "$expected" "$actual"
done
