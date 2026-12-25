#!/bin/bash
# date +%u gives the day of the week: 1 is Monday, 7 is Sunday.
for day in 2026-06-05 2026-06-06 2026-06-07 2026-06-08; do
  echo "$day is day $(date -d "$day" +%u)"
done
echo "six days before 2026-06-10: $(date -d '2026-06-10 - 6 days' +%F)"
