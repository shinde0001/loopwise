#!/bin/bash
# What did somebody type at the desk: a card, a number of days, or neither?
card_re='^([CHL])-([0-9]{4})$'
days_re='^([0-9]+) days?$'
while read -r answer; do
  if [[ $answer =~ $card_re ]]; then
    echo "Card ${BASH_REMATCH[2]} of branch ${BASH_REMATCH[1]}"
  elif [[ $answer =~ $days_re ]]; then
    echo "A loan for ${BASH_REMATCH[1]} days"
  else
    echo "Not understood: $answer"
  fi
done
