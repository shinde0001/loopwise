#!/bin/bash
# Each input line is the response of a service, as text. A good one looks like:
# {"title":"Ten Bridges","answer":"history","confidence":0.9}
# For a good response with confidence 0.5 or more, print: TITLE: ANSWER
# With less confidence, or no confidence at all, print: TITLE: needs a person
# When the line is not JSON at all, print: not JSON: LINE
while IFS= read -r line; do
  if ! echo "$line" | jq -e . > /dev/null 2>&1; then
    echo "not JSON: $line"
    continue
  fi
  title=$(echo "$line" | jq -r '.title')
  answer=$(echo "$line" | jq -r '.answer')
  confidence=$(echo "$line" | jq -r '.confidence')
  if [[ $confidence != null ]] && awk -v c="$confidence" 'BEGIN { exit !(c >= 0.5) }'; then
    echo "$title: $answer"
  else
    echo "$title: needs a person"
  fi
done
