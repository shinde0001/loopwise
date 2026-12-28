#!/bin/bash
# The pause doubles after every failure, but never goes over a limit.
delay=1
for attempt in 1 2 3 4 5 6 7; do
  echo "after failure $attempt: wait $delay seconds"
  delay=$(( delay * 2 > 30 ? 30 : delay * 2 ))
done
