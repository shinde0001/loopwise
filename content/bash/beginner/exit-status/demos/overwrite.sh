#!/bin/bash
grep -q "Zoe" members.txt
status=$?
echo "Searching is over"
echo "status of the last echo: $?"
echo "status of grep, saved: $status"
