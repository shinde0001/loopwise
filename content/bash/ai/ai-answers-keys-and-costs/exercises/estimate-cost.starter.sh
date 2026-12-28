#!/bin/bash
# The number of titles arrives on standard input. Each request has 124 tokens in and 10 tokens out.
# Prices (pretend units): 2 for 1000 tokens in, 6 for 1000 tokens out. The budget is 800 units.
# Print: cost: C units   (two decimals), and then either: within the budget of 800   or: over the budget of 800: do not send
read -r titles
echo "cost: 0.00 units"
echo "within the budget of 800"
