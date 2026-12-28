#!/bin/bash
# The checks of one line, one after the other. The first one that fails gives the reason.
known=" harbour hill oak park river "
for row in "211;harbour;Water;science;12" "213;park;Ten Bridges;;44" "216;mill;Water;science;14"; do
  IFS=';' read -r id branch title subject days <<< "$row"
  why="good"
  if [[ $known != *" $branch "* ]]; then
    why="unknown branch"
  elif [[ -z $subject ]]; then
    why="subject is empty"
  elif [[ ! $days =~ ^[0-9]+$ ]]; then
    why="days is not a number"
  fi
  echo "$id: $why ($title)"
done
