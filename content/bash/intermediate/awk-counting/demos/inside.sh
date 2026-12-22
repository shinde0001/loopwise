#!/bin/bash
total=0
for days in 12 31 5; do
  total=$(( total + days ))
done
echo "Bash: $total"
printf '12\n31\n5\n' | awk '{ total += $1 } END { print "awk:", total }'
