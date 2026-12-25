#!/bin/bash
# The members of the library. Leave this line as it is.
printf '%s\n' 'Ana Lee' 'Bo Chan' 'Ines Diaz' > members.txt

IFS= read -r name
count=$(bash -c "grep -c $name members.txt")
echo "$name: $count"
