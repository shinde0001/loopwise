#!/bin/bash
# Say what kind of file a name stands for
read -r name
case "$name" in
  *.txt) echo "text" ;;
esac
