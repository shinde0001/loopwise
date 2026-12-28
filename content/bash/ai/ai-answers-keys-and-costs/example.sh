#!/bin/bash
# Read the answer of a service by its status code. fakecall is a STAND-IN: it returns a body and a code, as curl -w would.
fakecall() {
  case $1 in
    200) printf '{"answer":"history","confidence":0.9}\n200\n' ;;
    401) printf '{"error":"the key is not valid"}\n401\n' ;;
    429) printf '{"error":"too many requests"}\n429\n' ;;
    *) printf '{"error":"the service had a problem"}\n500\n' ;;
  esac
}
handle() {
  local reply=$1 code body
  code=$(echo "$reply" | tail -n 1)
  body=$(echo "$reply" | sed '$d')
  case $code in
    200) echo "ok: $(echo "$body" | jq -r '.answer')" ;;
    401) echo "stop: the key is not valid, asking again will not help" ;;
    429) echo "slow down: too many requests, wait and try later" ;;
    5??) echo "service problem ($code): try again later" ;;
    *) echo "unknown code $code" ;;
  esac
}
for scenario in 200 401 429 500; do
  echo "code $scenario -> $(handle "$(fakecall "$scenario")")"
done
