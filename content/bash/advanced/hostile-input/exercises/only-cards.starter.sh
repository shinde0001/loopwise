#!/bin/bash
# The cards, and a secret next to them. Leave these lines as they are.
mkdir -p cards secret
echo 'Ana Lee' > cards/123456.txt
echo 'Bo Chan' > cards/654321.txt
echo 'Lib-2026-night' > secret/db.txt

while IFS= read -r card; do
  echo "$card: $(cat "cards/$card.txt")"
done
