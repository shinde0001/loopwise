#!/bin/bash
# Lines arrive on standard input, sorted. At most 100 lines.
# 1. Shuffle: put the key (line number * 37) % 101 and a semicolon in front of each line,
#    sort by that key as a number, and take the key away again.
# 2. Cut the shuffled lines as in the last exercise: 60 percent train, 20 percent validation (each rounded down), the rest test.
# Print one line for each part:  train: L1|L2|L3
cat
