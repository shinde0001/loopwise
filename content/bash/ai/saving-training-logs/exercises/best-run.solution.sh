#!/bin/bash
smalltrain() {
  awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
    for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
    printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
}
# Each line of the input is a run: the number of epochs and the rate. Each run gets a log. Leave this loop as it is.
mkdir -p ai-logs
while read -r epochs rate; do
  n=$(find ai-logs -name 'run-*.log' | wc -l)
  name=$(printf 'run-%02d' $((n + 1)))
  { echo "settings: epochs=$epochs rate=$rate"; smalltrain "$epochs" "$rate"; } > "ai-logs/$name.log"
done
# Print one line for each log: its name and the loss of its last epoch.
for log in ai-logs/run-*.log; do
  echo "$(basename "$log" .log) $(awk '/^epoch/ { loss = $4 } END { print loss }' "$log")"
done | sort -k2 -n > ranking.txt
cat ranking.txt
echo "best: $(head -n 1 ranking.txt | cut -d' ' -f1)"
