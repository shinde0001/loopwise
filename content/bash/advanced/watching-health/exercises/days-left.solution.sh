#!/bin/bash
# The size of the disk in kB. Leave this line as it is.
size=41152736
# Each input line is one morning: a day number and the used space in kB.
read -r first_day first_used
last_day=$first_day
last_used=$first_used
while read -r day used; do
  last_day=$day
  last_used=$used
done
days=$((last_day - first_day))
if (( days == 0 || last_used <= first_used )); then
  echo 'not growing'
else
  per_day=$(( (last_used - first_used) / days ))
  echo "growth: $per_day kB a day"
  echo "full in about $(( (size - last_used) / per_day )) days"
fi
