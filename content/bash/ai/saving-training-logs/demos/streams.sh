#!/bin/bash
# A stand-in that, like many real programs, sends its warnings to the error stream.
noisy() {
  echo "epoch 1 loss 41.000"
  echo "warning: the rate is high, the loss may grow" >&2
  echo "epoch 2 loss 224.460"
}
echo "--- only the normal output goes to the log:"
noisy > log-one.txt
echo "log-one.txt has $(wc -l < log-one.txt) lines"
echo "--- both streams go to the log:"
noisy > log-two.txt 2>&1
echo "log-two.txt has $(wc -l < log-two.txt) lines"
echo "--- wrong order: errors go to the screen"
noisy 2>&1 > log-three.txt
echo "log-three.txt has $(wc -l < log-three.txt) lines"
