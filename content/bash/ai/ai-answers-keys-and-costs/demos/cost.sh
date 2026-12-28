#!/bin/bash
# What 3000 titles would cost. The prices are pretend: 2 units for 1000 tokens in, 6 units for 1000 tokens out.
requests=3000
tokens_in=124
tokens_out=10
cost_in=$(echo "scale=2; $requests * $tokens_in * 2 / 1000" | bc)
cost_out=$(echo "scale=2; $requests * $tokens_out * 6 / 1000" | bc)
total=$(echo "scale=2; $cost_in + $cost_out" | bc)
echo "in: $cost_in units, out: $cost_out units, total: $total units"
budget=800
if (( $(echo "$total > $budget" | bc) )); then
  echo "over the budget of $budget: do not send"
else
  echo "within the budget of $budget"
fi
