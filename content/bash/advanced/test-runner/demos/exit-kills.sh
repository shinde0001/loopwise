#!/bin/bash
assert_eq() { [[ $1 == "$2" ]] || { echo "  expected [$2], got [$1]"; exit 1; }; }
test_one() { assert_eq 1 2; }
test_two() { assert_eq 2 2; }

for t in test_one test_two; do
  "$t" && echo "ok   $t"
done
echo "3 tests were planned. This line never comes."
