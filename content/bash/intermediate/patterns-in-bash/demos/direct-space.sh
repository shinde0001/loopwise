#!/bin/bash
answer='14 days'
if [[ $answer =~ ^[0-9]+ days$ ]]; then
  echo 'a number of days'
fi
