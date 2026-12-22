#!/bin/bash
count=$(wc -l < members.txt)
echo "count is $count"
if [[ $count -eq 6 ]]; then echo "exactly six"; fi
if [[ $count -ge 6 ]]; then echo "six or more"; fi
if [[ $count -lt 6 ]]; then echo "fewer than six"; fi
