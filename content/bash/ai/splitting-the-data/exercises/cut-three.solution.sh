#!/bin/bash
# Shuffled lines arrive on standard input. Cut them, in order, into three parts:
# the first 60 percent (rounded down) are train, the next 20 percent (rounded down) are validation,
# the rest is test. Print each part as a line:  train: L1|L2|L3   (the lines joined with |)
# A part with no lines prints just its name and a colon, for example  test:
awk '{ line[NR] = $0 }
  END {
    a = int(NR * 60 / 100); b = a + int(NR * 20 / 100)
    for (i = 1; i <= NR; i++) {
      p = (i <= a) ? "train" : (i <= b) ? "validation" : "test"
      out[p] = out[p] (out[p] == "" ? "" : "|") line[i]
    }
    print "train: " out["train"]; print "validation: " out["validation"]; print "test: " out["test"]
  }'
