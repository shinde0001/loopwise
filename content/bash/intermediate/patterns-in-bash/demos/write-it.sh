#!/bin/bash
day='2026-03-31'
re='^([0-9]{4})-([0-9]{2})-([0-9]{2})$'
if [[ $day =~ $re ]]; then
  echo "Year: ${BASH_REMATCH[1]}"
else
  echo "Not a date: $day"
fi
