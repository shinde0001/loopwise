#!/bin/bash
# The nightly job: three steps, one line in the log for each, and a status file at the end.
# smalltrain is a STAND-IN for a real training program. It fits a line to four points.
smalltrain() {
  awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
    for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
    printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
}
printf 'Ten Bridges\nBlue Hour\nTen Bridges\nThe Night Sky\n' > titles.txt
stamp="2026-06-01 02:00"
step() {
  local name=$1
  shift
  if "$@" > /dev/null 2>&1; then
    echo "$stamp $name ok" >> nightly.log
  else
    echo "$stamp $name FAILED" >> nightly.log
    return 1
  fi
}
prep() { sort -u titles.txt > clean.txt; }
train() { smalltrain 5 0.05 > train.log; }
check() { tail -n 1 train.log | awk '$4 < 1 { ok = 1 } END { exit !ok }'; }
if step prep prep && step train train && step check check; then
  echo "ok" > last-run.txt
else
  echo "failed" > last-run.txt
fi
cat nightly.log
echo "last run: $(cat last-run.txt)"
