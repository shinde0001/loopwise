#!/bin/bash
set -euo pipefail
total=0
for kind in novel science poetry; do
  count=$(grep -c ";$kind;" loans.csv || true)
  total=$((total + count))
done
echo "Loans of these kinds: $total"
if ! grep -q ';magazine;' loans.csv; then
  echo "No magazine is on loan."
fi
