#!/bin/bash
# Each input line is the code that one attempt of a call got. Try at most 4 times.
# Print "attempt N: code C" for each attempt. After a 200, print "succeeded on attempt N" and stop.
# When 4 attempts (or all lines) are used without a 200, print "gave up after N attempts".
max=4
attempt=0
while (( attempt < max )) && read -r code; do
  attempt=$((attempt + 1))
  echo "attempt $attempt: code $code"
  if [[ $code == 200 ]]; then
    echo "succeeded on attempt $attempt"
    exit 0
  fi
done
echo "gave up after $attempt attempts"
