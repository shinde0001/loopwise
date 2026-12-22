#!/bin/bash
name="Zoe"
if grep -q "$name" members.txt; then
  echo "$name is a member"
else
  echo "$name is not a member"
fi
