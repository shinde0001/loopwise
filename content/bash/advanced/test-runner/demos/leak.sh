#!/bin/bash
rate=5
fee() { echo $(( $1 * rate )); }
test_new_rate() { rate=10; [[ $(fee 2) == 20 ]]; }
test_normal_rate() { [[ $(fee 2) == 10 ]]; }

echo "--- in the same shell"
for t in test_new_rate test_normal_rate; do
  if "$t"; then echo "ok   $t"; else echo "FAIL $t"; fi
done
rate=5
echo "--- each in a subshell"
for t in test_new_rate test_normal_rate; do
  if ( "$t" ); then echo "ok   $t"; else echo "FAIL $t"; fi
done
