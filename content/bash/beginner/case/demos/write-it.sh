#!/bin/bash
day="Monday"
case "$day" in
  Saturday|Sunday) echo "weekend hours" ;;
  *) echo "normal hours" ;;
esac
