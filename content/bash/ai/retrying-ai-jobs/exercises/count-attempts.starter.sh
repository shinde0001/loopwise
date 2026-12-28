#!/bin/bash
# Each input line is the code that one attempt of a call got. Try at most 4 times.
# Print "attempt N: code C" for each attempt. After a 200, print "succeeded on attempt N" and stop.
# When 4 attempts (or all lines) are used without a 200, print "gave up after N attempts".
read -r code
echo "attempt 1: code $code"
