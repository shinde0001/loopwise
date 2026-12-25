#!/bin/bash
# A small test runner: every function whose name starts with test_ is a test.
late_fee() {
  local days=$1
  if (( days > 14 )); then echo $(( (days - 14) * 5 )); else echo 0; fi
}

assert_eq() {
  if [[ $1 != "$2" ]]; then
    echo "  expected [$2], got [$1]"
    exit 1
  fi
}

test_in_time() { assert_eq "$(late_fee 14)" 0; }
test_first_late_day() { assert_eq "$(late_fee 15)" 5; }
test_a_month() { assert_eq "$(late_fee 30)" 80; }
test_days_below_zero() { assert_eq "$(late_fee -3)" invalid; }

passed=0
failed=0
for t in $(compgen -A function test_); do
  if out=$("$t" 2>&1); then
    passed=$((passed + 1))
  else
    echo "FAIL $t"
    echo "$out"
    failed=$((failed + 1))
  fi
done
echo "$passed passed, $failed failed"
(( failed == 0 ))
