#!/bin/bash
# Decide what to do with the answer at the desk
read -r answer
if [[ $answer = yes ]]; then
  echo "Cleaning up"
elif [[ $answer = no ]]; then
  echo "Nothing is changed"
else
  echo "Please answer yes or no"
fi
