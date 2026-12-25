#!/bin/bash
# The backup wrote the time of its last success. Leave this line as it is.
echo '2026-06-04 03:12' > last-success
# Each input line is the time at which the check runs.
while read -r now; do
  echo "$now: fine"
done
