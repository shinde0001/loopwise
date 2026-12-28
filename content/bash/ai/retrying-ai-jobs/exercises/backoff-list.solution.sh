#!/bin/bash
# The number of attempts arrives on standard input. After each failed attempt except the last, the job waits.
# The first wait is 1, and every wait is twice the one before, but never more than 8.
# Print one line for each wait: before attempt K: wait S    (K counts from 2)
# With only one attempt there is no wait: print "no pause needed".
read -r attempts
if (( attempts < 2 )); then
  echo "no pause needed"
fi
delay=1
for (( k = 2; k <= attempts; k++ )); do
  echo "before attempt $k: wait $delay"
  delay=$(( delay * 2 > 8 ? 8 : delay * 2 ))
done
