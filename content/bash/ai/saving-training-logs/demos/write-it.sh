#!/bin/bash
smalltrain() {
  awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
    for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
    printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
}
mkdir -p ai-logs
# Write one log with a header, the epochs and a status line.
{
  echo "settings: epochs=4 rate=0.05"
  smalltrain 4 0.05 2>&1
  echo "status: $?"
} > ai-logs/run-01.log
cat ai-logs/run-01.log
