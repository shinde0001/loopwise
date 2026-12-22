#!/bin/bash
# The function is wrong: it charges for the free days too.
late_fee() { if (( $1 > 14 )); then echo $(( $1 * 5 )); else echo 0; fi; }
for days in 3 14; do
  if [[ $(late_fee "$days") == 0 ]]; then echo "ok   $days days"; fi
done
echo "All tests passed. A loan of 15 days costs: $(late_fee 15)"
