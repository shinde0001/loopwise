#!/bin/bash
# Each input line is a status code from a service. Print: CODE: WORDS
# 200 -> ok, 401 -> key problem, 429 -> slow down, any 5xx -> service problem, anything else -> other
while read -r code; do
  case $code in
    200) kind="ok" ;;
    401) kind="key problem" ;;
    429) kind="slow down" ;;
    5??) kind="service problem" ;;
    *) kind="other" ;;
  esac
  echo "$code: $kind"
done
