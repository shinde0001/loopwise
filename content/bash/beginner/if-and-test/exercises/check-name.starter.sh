#!/bin/bash
# Check a name typed at the desk
read -r name
if grep -q "$name" members.txt; then
  echo "$name is a member"
fi
