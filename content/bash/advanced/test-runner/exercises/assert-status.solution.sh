#!/bin/bash
# assert_status EXPECTED COMMAND...: runs the command without showing its output
# and fails the test when its status is not EXPECTED.
assert_status() {
  local expected=$1 status=0
  shift
  "$@" > /dev/null 2>&1 || status=$?
  if (( status != expected )); then
    echo "  expected status $expected, got $status"
    exit 1
  fi
}

# The tests and the runner. Leave them as they are.
test_door_opened() { assert_status 0 grep -q open logs/door.log; }
test_no_fire() { assert_status 1 grep -q FIRE logs/door.log; }
test_missing_log() { assert_status 2 grep -q open logs/nothing.log; }
test_list_nothing() { assert_status 0 ls nothing; }

for t in $(compgen -A function test_); do
  if out=$("$t" 2>&1); then echo "ok   $t"; else echo "FAIL $t"; echo "$out"; fi
done
