#!/bin/bash
late_fee() { if (( $1 > 14 )); then echo $(( ($1 - 14) * 5 )); else echo 0; fi; }
failed=0
check() {
  if [[ $2 == "$3" ]]; then echo "ok   $1"
  else echo "FAIL $1: expected $2, got $3"; failed=$((failed + 1)); fi
}
check 'no fee at 14 days' 0 "$(late_fee 14)"
check 'one day late' 5 "$(late_fee 15)"
echo "failed: $failed"
