#!/bin/bash
askservice() {
  jq -c '.title | ascii_downcase as $t
    | (if ($t | test("bridge|war|empire|king")) then "history"
       elif ($t | test("sky|water|star")) then "science"
       elif ($t | test("blue|love|garden")) then "novel"
       else "unknown" end) as $s
    | {answer: $s, confidence: (if $s == "unknown" then 0 else 0.9 end)}'
}
# Build the body for a title and ask the stand-in service. Try other titles.
title='Roman Bridges'
body=$(jq -cn --arg title "$title" '{title: $title}')
echo "$body"
echo "$body" | askservice
