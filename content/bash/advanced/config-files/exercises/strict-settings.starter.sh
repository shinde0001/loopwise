#!/bin/bash
# A settings file arrives on standard input.
declare -A conf
while IFS='=' read -r key value; do
  conf[$key]=$value
done
echo "settings ok"
