#!/bin/bash
# The input is what df -P printed: a header line, then one line for each disk.
awk 'NR > 1 {
  use = $5; sub("%", "", use)
  state = (use >= 90 ? "CRITICAL" : use >= 80 ? "WARN" : "ok")
  print state, $6, use "%"
}'
