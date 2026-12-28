#!/bin/bash
askservice() {
  jq -c '.title | ascii_downcase as $t
    | (if ($t | test("bridge|war|empire|king")) then "history"
       elif ($t | test("sky|water|star")) then "science"
       elif ($t | test("blue|love|garden")) then "novel"
       else "unknown" end) as $s
    | {answer: $s, confidence: (if $s == "unknown" then 0 else 0.9 end)}'
}
cat > new-books.txt <<'END'
Ten Bridges
Blue Hour
The Night Sky
The "Last" Garden
Quiet Mountains
Roman Bridges
END
# One request for each title. The results go into a file, one line for each title.
: > subjects.csv
while IFS= read -r title; do
  response=$(jq -cn --arg title "$title" '{title: $title}' | askservice)
  echo "$title;$(echo "$response" | jq -r '.answer');$(echo "$response" | jq -r '.confidence')" >> subjects.csv
done < new-books.txt
cat subjects.csv
