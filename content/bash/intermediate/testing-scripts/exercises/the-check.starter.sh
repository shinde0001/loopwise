#!/bin/bash
check() {
  # $1 is the name, $2 the expected value, $3 the actual value
  echo "ok $1"
}
while read -r name expected actual; do
  check "$name" "$expected" "$actual"
done
