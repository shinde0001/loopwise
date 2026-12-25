#!/bin/bash
# Look up each requested name, and treat every name as data, never as code.
printf '%s\n' 'Ana Lee' 'Bo Chan' 'Ines Diaz' > members.txt
printf '%s\n' 'Bo Chan' '-v' 'Ana; echo HACKED' '../secret' > requests.txt
name_rule='^[A-Za-z][A-Za-z ]*$'

while IFS= read -r name; do
  if [[ ! $name =~ $name_rule ]]; then
    printf 'refused: %q\n' "$name"
    continue
  fi
  printf '%s: %s\n' "$name" "$(grep -c -- "$name" members.txt)"
done < requests.txt
