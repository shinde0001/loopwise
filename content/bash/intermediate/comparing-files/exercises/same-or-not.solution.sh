#!/bin/bash
read -r file
cmp -s members.txt "$file"
case $? in
  0) echo "same" ;;
  1) echo "different" ;;
  *) echo "cannot compare" ;;
esac
