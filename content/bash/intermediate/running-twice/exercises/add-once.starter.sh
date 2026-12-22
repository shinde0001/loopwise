#!/bin/bash
set -euo pipefail
printf 'Amara\nLuisa\n' > list.txt

while read -r name; do
  echo "$name" >> list.txt
done
cat list.txt
