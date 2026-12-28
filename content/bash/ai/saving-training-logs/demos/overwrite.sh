#!/bin/bash
smalltrain() {
  awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
    for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
    printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
}
echo "first run" > train.log
smalltrain 2 0.02 >> train.log
echo "second run, same file name" > train.log
smalltrain 2 0.05 >> train.log
echo "lines in train.log: $(wc -l < train.log)"
cat train.log
