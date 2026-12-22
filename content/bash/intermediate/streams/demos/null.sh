#!/bin/bash
if grep -q 'Amara' members.txt 2>/dev/null; then
  echo 'Amara is a member'
fi
ls nothing.txt &>/dev/null
echo "status is still $?"
