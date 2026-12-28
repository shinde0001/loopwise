#!/bin/bash
# Ask a service for the subject of one title, the way a script would.
# askservice is a STAND-IN for the service on the internet. It reads the request body, and prints a response.
askservice() {
  jq -c '.title | ascii_downcase as $t
    | (if ($t | test("bridge|war|empire|king")) then "history"
       elif ($t | test("sky|water|star")) then "science"
       elif ($t | test("blue|love|garden")) then "novel"
       else "unknown" end) as $s
    | {answer: $s, confidence: (if $s == "unknown" then 0 else 0.9 end)}'
}
title='Ten Bridges'
body=$(jq -cn --arg title "$title" '{title: $title}')
echo "request body: $body"
response=$(echo "$body" | askservice)
echo "response: $response"
echo "subject: $(echo "$response" | jq -r '.answer')"
echo "confidence: $(echo "$response" | jq -r '.confidence')"
