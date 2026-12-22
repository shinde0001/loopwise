#!/bin/bash
if grep -q "Chen" members.txt; then
  echo "Chen is a member"
  echo "Loans are allowed"
fi
echo "Done"
