#!/bin/bash
check_with_return() { [[ $1 == "$2" ]] || { echo "  expected [$2], got [$1]"; return 1; }; }
check_with_exit() { [[ $1 == "$2" ]] || { echo "  expected [$2], got [$1]"; exit 1; }; }

test_return() {
  check_with_return 3 4
  check_with_return 5 5
}
test_exit() {
  check_with_exit 3 4
  check_with_exit 5 5
}

for t in test_return test_exit; do
  if ( "$t" ); then echo "ok   $t"; else echo "FAIL $t"; fi
done
