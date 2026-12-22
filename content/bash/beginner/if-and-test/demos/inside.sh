#!/bin/bash
role="desk"
if [[ $role = admin ]]; then
  greeting="Hello, administrator"
elif [[ $role = desk ]]; then
  greeting="Hello, desk"
else
  greeting="Hello"
fi
echo "$greeting"
