#!/bin/bash
answer="Y"
case "$answer" in
  y|Y|yes) echo "You said yes" ;;
  n|N|no) echo "You said no" ;;
  *) echo "Please say yes or no" ;;
esac
