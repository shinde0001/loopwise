#!/bin/bash
# Read one card number and say whether its form is right.
read -r card

if [[ $card == H-* ]]; then
  echo "good"
else
  echo "not good"
fi
