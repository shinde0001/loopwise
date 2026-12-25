#!/bin/bash
# The returns of today, one file per branch. Leave these lines as they are.
mkdir -p returns && cd returns || exit 1
echo 'Hill: 3 books' > hill.txt
echo 'Park: 5 books' > park.txt
touch -- -n

# Print all returns, without line numbers.
cat -- *
