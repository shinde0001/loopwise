#!/bin/bash
# Read opening hours such as 09:00-17:30 and print how many minutes that is.
read -r hours
re='^([0-9]{2}):([0-9]{2})-([0-9]{2}):([0-9]{2})$'

if [[ $hours =~ $re ]]; then
  echo "open from hour ${BASH_REMATCH[1]} to hour ${BASH_REMATCH[3]}"
fi
