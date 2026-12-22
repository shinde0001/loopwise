#!/bin/bash
# Card numbers arrive on standard input, one on each line.
# H-1042 becomes: 1042 H
# Anything else becomes: bad line: ...
re='^([CHL])-([0-9]{4})$'

while read -r card; do
  if [[ $card =~ $re ]]; then
    echo "${BASH_REMATCH[2]} ${BASH_REMATCH[1]}"
  else
    echo "bad line: $card"
  fi
done
