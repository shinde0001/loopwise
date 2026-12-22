#!/bin/bash
cat > fees.sh <<'END'
late_fee() {
  if (( $1 > 14 )); then echo $(( ($1 - 14) * 5 ))
  else echo 0
  fi
}
END
cat > test_fees.sh <<'END'
source ./fees.sh
failed=0
for case in '0 0' '14 0' '15 5' '30 80'; do
  read -r days expected <<< "$case"
  actual=$(late_fee "$days")
  if [[ $actual != "$expected" ]]; then
    echo "FAIL $days: expected $expected, got $actual"
    failed=$((failed + 1))
  fi
done
echo "failed: $failed"
(( failed == 0 ))
END
bash test_fees.sh
echo "exit status: $?"
