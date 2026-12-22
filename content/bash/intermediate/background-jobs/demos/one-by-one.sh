#!/bin/bash
ask() { sleep 0.2; echo "$1 answered"; }

for branch in Main Harbour Hill; do
  ask "$branch"
done
echo 'about 0.6 seconds of waiting'
