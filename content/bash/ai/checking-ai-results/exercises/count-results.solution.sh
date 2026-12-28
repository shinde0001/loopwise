#!/bin/bash
# Six titles were sent. The results arrive on standard input, one line for each.
# Print "ok: 6 results" when there are 6 lines, otherwise "FAIL: N results for 6 titles".
lines=$(wc -l)
if (( lines == 6 )); then
  echo "ok: 6 results"
else
  echo "FAIL: $lines results for 6 titles"
fi
