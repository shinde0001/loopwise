#!/bin/bash
mapfile -t members < members.txt
echo "Members: ${#members[@]}"
echo "First: ${members[0]}"
echo "Last: ${members[-1]}"
