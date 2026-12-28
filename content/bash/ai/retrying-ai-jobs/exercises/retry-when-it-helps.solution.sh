#!/bin/bash
# Each input line is the code that one attempt got. Try at most 3 times.
# Print "attempt N: code C" for each attempt.
# After a 200: print "succeeded on attempt N" and stop.
# After 400, 401, 403 or 404 (asking again will not help): print "stop: C will not get better" and stop.
# After any other code, try again. When 3 attempts are used: print "gave up after 3 attempts".
max=3
attempt=0
while (( attempt < max )) && read -r code; do
  attempt=$((attempt + 1))
  echo "attempt $attempt: code $code"
  case $code in
    200)
      echo "succeeded on attempt $attempt"
      exit 0
      ;;
    400|401|403|404)
      echo "stop: $code will not get better"
      exit 2
      ;;
  esac
done
echo "gave up after $attempt attempts"
