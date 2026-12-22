#!/bin/bash
re='^([CHL])-([0-9]+)$'
for card in H-1042 X-7 L-4006; do
  if [[ $card =~ $re ]]; then
    echo "$card is good"
  fi
  number="${BASH_REMATCH[2]}"
  echo "number: [$number]"
done
