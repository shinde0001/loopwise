#!/bin/bash
mkdir -p reports secret
echo 'March: 412 loans' > reports/march.txt
echo 'Lib-2026-night' > secret/db.txt
for month in march ../secret/db; do
  echo "$month -> $(cat "reports/$month.txt")"
done
