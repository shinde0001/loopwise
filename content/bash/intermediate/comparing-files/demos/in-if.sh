#!/bin/bash
cp members.txt list.txt
if cmp -s members.txt list.txt; then
  echo "The copy is good."
else
  echo "The copy is NOT good."
fi
