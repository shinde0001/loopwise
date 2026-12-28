#!/bin/bash
# Each input line is a status code from a service. Print: CODE: WORDS
# 200 -> ok, 401 -> key problem, 429 -> slow down, any 5xx -> service problem, anything else -> other
while read -r code; do
  echo "$code: other"
done
