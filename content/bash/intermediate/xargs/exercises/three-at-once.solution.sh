#!/bin/bash
# One title per line. Print "TITLE: N letters" for each, then sort the lines.
tr '\n' '\0' |
  xargs -0 -r -n 1 -P 3 bash -c 'sleep 0.1; echo "$1: ${#1} letters"' _ |
  sort
