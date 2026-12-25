#!/bin/bash
mkdir -p out
printf '%s\n' harbour hill park river oak |
  xargs -P 3 -I{} sh -c 'sleep 0.1; echo "packed $1" > "out/$1.txt"' _ {}
echo "xargs ended with status $?"
cat out/harbour.txt out/hill.txt out/park.txt out/river.txt out/oak.txt
