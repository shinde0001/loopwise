#!/bin/bash
card='H-1042'
re='^[CHL]-[0-9]{4}$'
if [[ $card =~ $re ]]; then
  echo "$card is good"
else
  echo "$card is not good"
fi
