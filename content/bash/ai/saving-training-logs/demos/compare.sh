#!/bin/bash
smalltrain() {
  awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
    for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
    printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
}
mkdir -p ai-logs
for setting in "6 0.02" "6 0.05" "6 0.2"; do
  read -r epochs rate <<< "$setting"
  n=$(find ai-logs -name 'run-*.log' | wc -l)
  name=$(printf 'run-%02d' $((n + 1)))
  { echo "settings: epochs=$epochs rate=$rate"; smalltrain "$epochs" "$rate"; } > "ai-logs/$name.log"
done
# One line for each log: its name and the loss of its last epoch. Sorted, the first line is the best run.
echo "best run, with its last loss:"
for log in ai-logs/run-*.log; do
  echo "$(basename "$log" .log) $(awk '/^epoch/ { loss = $4 } END { print loss }' "$log")"
done | sort -k2 -n | head -n 1
