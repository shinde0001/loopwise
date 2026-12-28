#!/bin/bash
# Each input line is a title. Print the request body for it, as JSON on one line: {"title":"..."}
while IFS= read -r title; do
  jq -cn --arg title "$title" '{title: $title}'
done
