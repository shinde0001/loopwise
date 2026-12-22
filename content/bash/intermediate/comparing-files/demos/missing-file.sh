#!/bin/bash
if diff -q members.txt lost.txt; then
  echo "No change."
else
  echo "The list has changed!"
fi
