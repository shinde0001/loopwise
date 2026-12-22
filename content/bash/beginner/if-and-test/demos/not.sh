#!/bin/bash
word="virus"
if ! grep -q "$word" logs/access.log; then
  echo "No $word in the log"
fi
