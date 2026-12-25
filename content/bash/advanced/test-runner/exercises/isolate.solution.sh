#!/bin/bash
branch=central
assert_eq() { [[ $1 == "$2" ]] || { echo "  expected [$2], got [$1]"; exit 1; }; }

# The tests. Leave them as they are.
test_a_hill_branch() { branch=hill; assert_eq "$branch" hill; }
test_b_default_branch() { assert_eq "$branch" central; }
test_c_old_folder() { cd old && assert_eq "$(ls | wc -l)" 4; }
test_d_members() { assert_eq "$(wc -l < members.txt)" 6; }

# The runner.
passed=0
failed=0
for t in $(compgen -A function test_); do
  if ( "$t" ); then
    echo "ok   $t"
    passed=$((passed + 1))
  else
    echo "FAIL $t"
    failed=$((failed + 1))
  fi
done
echo "$passed passed, $failed failed"
