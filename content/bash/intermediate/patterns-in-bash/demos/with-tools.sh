#!/bin/bash
card='H-1042'
if echo "$card" | grep -qE '^[CHL]-[0-9]{4}$'; then
  branch="$(echo "$card" | cut -d '-' -f 1)"
  number="$(echo "$card" | cut -d '-' -f 2)"
  echo "Branch $branch, number $number"
fi
