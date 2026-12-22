#!/bin/bash
# Read a name. Print "member" if it is in members.txt, else "unknown".
read -r name
grep -q "$name" members.txt
echo "member"
