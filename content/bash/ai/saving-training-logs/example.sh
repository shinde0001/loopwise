#!/bin/bash
# Three training runs. Each run gets its own log. Then we read the results.
# smalltrain is a STAND-IN for a real training program: it fits a line to four points.
smalltrain() {
  awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
    for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
    printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
}
mkdir -p ai-logs
train() {
  local n name
  n=$(find ai-logs -name 'run-*.log' | wc -l)
  name=$(printf 'run-%02d' $((n + 1)))
  {
    echo "settings: epochs=$1 rate=$2"
    smalltrain "$1" "$2" 2>&1
  } > "ai-logs/$name.log"
  echo "$name written"
}
train 6 0.02
train 6 0.05
train 6 0.2
for log in ai-logs/run-*.log; do
  echo "$(basename "$log" .log) | $(head -n 1 "$log") | $(tail -n 1 "$log")"
done
