#!/bin/bash
read -r answer
case "$answer" in
  y|Y|yes) echo "yes" ;;
  n|N|no) echo "no" ;;
  *) echo "what?" ;;
esac
