#!/bin/bash
# A body built by jq, and a body built by hand. The title has quotation marks inside.
title='The "Last" Garden'
echo "by jq:   $(jq -cn --arg title "$title" '{title: $title}')"
echo "by hand: {\"title\":\"$title\"}"
