#!/bin/bash
# Is the body that was built by hand valid JSON? jq -e . checks it.
title='The "Last" Garden'
by_hand="{\"title\":\"$title\"}"
if echo "$by_hand" | jq -e . > /dev/null 2>&1; then
  echo "by hand: valid JSON"
else
  echo "by hand: NOT valid JSON, a real service would refuse it"
fi
by_jq=$(jq -cn --arg title "$title" '{title: $title}')
if echo "$by_jq" | jq -e . > /dev/null 2>&1; then
  echo "by jq: valid JSON"
fi
