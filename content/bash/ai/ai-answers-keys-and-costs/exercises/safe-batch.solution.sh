#!/bin/bash
# Each input line is the status code that one request got. Handle them in order.
# 200 -> ok, 429 -> slow down, 5xx -> service problem, anything else -> other.
# A 401 means the key is bad: print "stop: the key is not valid" and ask nothing more.
# At the end print: asked N of M   (N lines handled, M lines in all)
mapfile -t codes
n=0
for code in "${codes[@]}"; do
  n=$((n + 1))
  case $code in
    200) echo "ok" ;;
    401) echo "stop: the key is not valid"; break ;;
    429) echo "slow down" ;;
    5??) echo "service problem" ;;
    *) echo "other" ;;
  esac
done
echo "asked $n of ${#codes[@]}"
