#!/bin/bash
read -r name
if [[ $name = Ines ]]; then
  echo "Hello, administrator"
elif [[ $name = Bo ]]; then
  echo "Hello, desk"
else
  echo "Please ask at the desk"
fi
