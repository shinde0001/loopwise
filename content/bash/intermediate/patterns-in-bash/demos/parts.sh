#!/bin/bash
card='H-1042'
re='^([CHL])-([0-9]{4})$'
if [[ $card =~ $re ]]; then
  echo "All:    ${BASH_REMATCH[0]}"
  echo "Branch: ${BASH_REMATCH[1]}"
  echo "Number: ${BASH_REMATCH[2]}"
fi
