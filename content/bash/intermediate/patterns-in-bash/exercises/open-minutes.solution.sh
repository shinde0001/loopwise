#!/bin/bash
# Read opening hours such as 09:00-17:30 and print how many minutes that is.
read -r hours
re='^([0-9]{2}):([0-9]{2})-([0-9]{2}):([0-9]{2})$'

if [[ $hours =~ $re ]]; then
  start=$(( 10#${BASH_REMATCH[1]} * 60 + 10#${BASH_REMATCH[2]} ))
  end=$(( 10#${BASH_REMATCH[3]} * 60 + 10#${BASH_REMATCH[4]} ))
  echo "$(( end - start ))"
else
  echo "not understood"
fi
