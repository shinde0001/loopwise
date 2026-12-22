#!/bin/bash
read -r name
if [[ $name = "" ]]; then
  echo "No name given"
elif ! grep -q "$name" members.txt; then
  echo "$name is not a member"
else
  echo "$name is a member"
fi
