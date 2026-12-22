#!/bin/bash
# Read one card number and say whether its form is right.
read -r card
re='^[CHL]-[0-9]{4}$'

if [[ $card =~ $re ]]; then
  echo "good"
else
  echo "not good"
fi
