#!/bin/bash
read -r answer
if [[ $answer = yes ]]; then
  echo "Deleting old files"
else
  echo "Nothing changed"
fi
