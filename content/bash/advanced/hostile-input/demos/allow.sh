#!/bin/bash
name_rule='^[A-Za-z][A-Za-z ]*$'
for name in 'Ana Lee' '-v' 'Bo; rm -rf ~' 'Ines Diaz'; do
  if [[ $name =~ $name_rule ]]; then
    echo "ok: $name"
  else
    printf 'refused: %q\n' "$name"
  fi
done
