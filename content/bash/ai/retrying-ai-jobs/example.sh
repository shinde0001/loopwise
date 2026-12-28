#!/bin/bash
# Try a call again when it fails. flaky is a STAND-IN for a call to a service: it fails at first, and then works.
# A counter file keeps the number of calls, because every call runs in a new shell. One second lasts a hundredth of a second here.
fail_first=2
fail_code=503
flaky() {
  local n
  n=$(cat calls.count 2>/dev/null || echo 0)
  n=$((n + 1))
  echo "$n" > calls.count
  if (( n <= fail_first )); then echo "$fail_code"; else echo 200; fi
}
pause() { sleep "$(awk -v d="$1" 'BEGIN { printf "%.3f", d / 100 }')"; }
retry() {
  local max=$1 attempt=1 delay=1 code
  shift
  while (( attempt <= max )); do
    code=$("$@")
    echo "attempt $attempt: code $code"
    if [[ $code == 200 ]]; then
      return 0
    fi
    if (( attempt < max )); then
      echo "waiting $delay s, then trying again"
      pause "$delay"
      delay=$((delay * 2))
    fi
    attempt=$((attempt + 1))
  done
  echo "gave up after $max attempts"
  return 1
}
retry 4 flaky
echo "retry ended with status $?"
