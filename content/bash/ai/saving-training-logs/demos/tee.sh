#!/bin/bash
smalltrain() {
  awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
    for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
    printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
}
# Written out, the way tee shows it: the text goes to the screen and into the file.
smalltrain 3 0.02 | tee run.log
echo "--- the same text is in run.log: $(wc -l < run.log) lines"
echo "a note that is added at the end" | tee -a run.log
echo "--- run.log now has $(wc -l < run.log) lines"
