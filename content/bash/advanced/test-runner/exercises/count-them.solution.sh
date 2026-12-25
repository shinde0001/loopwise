#!/bin/bash
shelf() {
  case ${1:0:1} in
    [A-M]) echo left ;;
    [N-Z]) echo right ;;
    *) echo unknown ;;
  esac
}
assert_eq() { [[ $1 == "$2" ]] || { echo "  expected [$2], got [$1]"; exit 1; }; }

# The tests. Leave them as they are.
test_amara() { assert_eq "$(shelf Amara)" left; }
test_zola() { assert_eq "$(shelf Zola)" right; }
test_lower_case() { assert_eq "$(shelf zola)" right; }
test_number() { assert_eq "$(shelf 42)" unknown; }

# The runner: so far it only names the tests.
passed=0
failed=0
for t in $(compgen -A function test_); do
  if out=$("$t" 2>&1); then
    echo "ok   $t"
    passed=$((passed + 1))
  else
    echo "FAIL $t"
    echo "$out"
    failed=$((failed + 1))
  fi
done
echo "$passed passed, $failed failed"
