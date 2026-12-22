#!/bin/bash
read -r name
case "$name" in
  *.txt) echo "text" ;;
  *.log) echo "log" ;;
  *.jpg|*.png) echo "picture" ;;
  *) echo "unknown" ;;
esac
