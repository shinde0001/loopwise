#!/bin/bash
# The clock of tonight's test. Leave these two lines as they are.
now_hour=2
now_min=30
# matches FIELD VALUE: does FIELD allow VALUE?
matches() {
  local field=$1 value=$2
  if [[ $field == '*' ]]; then
    return 0
  elif [[ $field == '*/'* ]]; then
    (( value % ${field#*/} == 0 ))
  else
    (( field == value ))
  fi
}
# Each input line is one line of a crontab.
while read -r min hour _ _ _ command; do
  if matches "$min" "$now_min" && matches "$hour" "$now_hour"; then
    echo "start: $command"
  fi
done
