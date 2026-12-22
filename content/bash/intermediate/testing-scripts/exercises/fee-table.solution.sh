#!/bin/bash
late_fee() { if (( $1 > 14 )); then echo $(( ($1 - 14) * 5 )); else echo 0; fi; }
# Each input line: days, then the fee that Ines expects.
# Print a FAIL line for each wrong one, then the two numbers.
passed=0
failed=0
while read -r days expected; do
  actual=$(late_fee "$days")
  if [[ $actual == "$expected" ]]; then
    passed=$((passed + 1))
  else
    echo "FAIL $days: expected $expected, got $actual"
    failed=$((failed + 1))
  fi
done
echo "passed $passed, failed $failed"
