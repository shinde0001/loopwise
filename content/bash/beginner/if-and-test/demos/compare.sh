#!/bin/bash
day="Friday"
if [[ $day = Friday ]]; then
  echo "Run the weekly report"
fi
if [[ $day != Sunday ]]; then
  echo "The library is open"
fi
