#!/bin/bash
# What each family of codes means.
for code in 200 204 301 400 401 403 404 429 500 503; do
  case $code in
    2??) kind="it worked" ;;
    3??) kind="look somewhere else" ;;
    401|403) kind="a problem with the key or the rights: do not try again" ;;
    429) kind="too many requests: slow down" ;;
    4??) kind="the request was wrong: do not send it again as it is" ;;
    5??) kind="the service has a problem: try again later" ;;
  esac
  echo "$code: $kind"
done
