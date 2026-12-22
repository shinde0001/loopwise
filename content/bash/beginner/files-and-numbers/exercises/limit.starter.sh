#!/bin/bash
# How many loans does this member have?
read -r name
count=$(grep -c "$name;" loans.csv)
echo "$count"
