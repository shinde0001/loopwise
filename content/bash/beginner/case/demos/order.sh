#!/bin/bash
file="access.log"
case "$file" in
  *) echo "some file" ;;
  *.log) echo "a log" ;;
esac
