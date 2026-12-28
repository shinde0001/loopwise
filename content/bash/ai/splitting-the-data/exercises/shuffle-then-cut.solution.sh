#!/bin/bash
# Lines arrive on standard input, sorted. At most 100 lines.
# 1. Shuffle: put the key (line number * 37) % 101 and a semicolon in front of each line,
#    sort by that key as a number, and take the key away again.
# 2. Cut the shuffled lines as in the last exercise: 60 percent train, 20 percent validation (each rounded down), the rest test.
# Print one line for each part:  train: L1|L2|L3
awk '{ print (NR * 37) % 101 ";" $0 }' | sort -t';' -k1,1n | cut -d';' -f2- |
  awk '{ line[NR] = $0 }
  END {
    a = int(NR * 60 / 100); b = a + int(NR * 20 / 100)
    for (i = 1; i <= NR; i++) {
      p = (i <= a) ? "train" : (i <= b) ? "validation" : "test"
      out[p] = out[p] (out[p] == "" ? "" : "|") line[i]
    }
    print "train: " out["train"]; print "validation: " out["validation"]; print "test: " out["test"]
  }'
