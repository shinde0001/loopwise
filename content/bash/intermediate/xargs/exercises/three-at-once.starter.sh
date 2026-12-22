#!/bin/bash
# One title per line. Print "TITLE: N letters" for each, then sort the lines.
while read -r title; do
  sleep 0.1
  echo "$title: ${#title} letters"
done | sort
