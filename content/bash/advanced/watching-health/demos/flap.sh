#!/bin/bash
readings=(88 91 89 90 89 91 85 79)
echo '--- one limit, 90:'
high=0
for use in "${readings[@]}"; do
  if (( use >= 90 && !high )); then echo "ALERT $use%"; high=1; fi
  if (( use < 90 && high )); then echo "ok again $use%"; high=0; fi
done
echo '--- alert at 90, all clear only below 80:'
high=0
for use in "${readings[@]}"; do
  if (( use >= 90 && !high )); then echo "ALERT $use%"; high=1; fi
  if (( use < 80 && high )); then echo "ok again $use%"; high=0; fi
done
