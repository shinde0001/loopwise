#!/bin/bash
# Card numbers arrive on standard input, typed in many ways.
# h1042, H 1042 and h-1042 all become H-1042. An empty line becomes: no card

while read -r card; do
  card="${card^^}"
  card="${card// /}"
  card="${card//-/}"
  if [[ -z $card ]]; then
    echo "no card"
  else
    echo "${card:0:1}-${card:1}"
  fi
done
