#!/bin/bash
attempt=1
max=3
delay=1
while (( attempt <= max )); do
  if (( attempt < 3 )); then result=fail; else result=ok; fi
  echo "attempt $attempt: $result, next pause $delay"
  attempt=$((attempt + 1))
  delay=$((delay * 2))
done
