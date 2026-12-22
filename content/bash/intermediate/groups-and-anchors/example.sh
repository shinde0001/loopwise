#!/bin/bash
# Lines and texts that must fit from the first sign to the last
echo "Doors that opened before nine:"
grep -E '^(main|staff) 08:[0-9]{2} open$' logs/door.log
echo "Nights that went wrong:"
grep -cE ' failed$' logs/backup.log
card="H-1042"
if echo "$card" | grep -qE '^(C|H|L)-[0-9]{4}$'; then
  echo "$card is a good card number"
fi
