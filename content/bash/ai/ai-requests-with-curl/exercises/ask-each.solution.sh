#!/bin/bash
# askservice is a STAND-IN for the service on the internet. Leave it as it is.
askservice() {
  jq -c '.title | ascii_downcase as $t
    | (if ($t | test("bridge|war|empire|king")) then "history"
       elif ($t | test("sky|water|star")) then "science"
       elif ($t | test("blue|love|garden")) then "novel"
       else "unknown" end) as $s
    | {answer: $s, confidence: (if $s == "unknown" then 0 else 0.9 end)}'
}
# Each input line is a title. Ask the service for each one, and print: title;answer;confidence
while IFS= read -r title; do
  response=$(jq -cn --arg title "$title" '{title: $title}' | askservice)
  echo "$title;$(echo "$response" | jq -r '.answer');$(echo "$response" | jq -r '.confidence')"
done
