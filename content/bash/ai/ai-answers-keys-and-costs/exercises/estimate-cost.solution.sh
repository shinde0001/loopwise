#!/bin/bash
# The number of titles arrives on standard input. Each request has 124 tokens in and 10 tokens out.
# Prices (pretend units): 2 for 1000 tokens in, 6 for 1000 tokens out. The budget is 800 units.
# Print: cost: C units   (two decimals), and then either: within the budget of 800   or: over the budget of 800: do not send
read -r titles
cost=$(awk -v n="$titles" 'BEGIN { printf "%.2f", n * 124 * 2 / 1000 + n * 10 * 6 / 1000 }')
echo "cost: $cost units"
if awk -v c="$cost" 'BEGIN { exit !(c > 800) }'; then
  echo "over the budget of 800: do not send"
else
  echo "within the budget of 800"
fi
