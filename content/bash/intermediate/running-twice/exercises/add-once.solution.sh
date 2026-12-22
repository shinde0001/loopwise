#!/bin/bash
set -euo pipefail
printf 'Amara\nLuisa\n' > list.txt

while read -r name; do
  grep -qxF -- "$name" list.txt || echo "$name" >> list.txt
done
cat list.txt
