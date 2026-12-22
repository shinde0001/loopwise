#!/bin/bash
ask() { sleep 0.2; echo "$1 has $2 loans" > "$1.txt"; }

read -r first
read -r second
ask Harbour "$first" &
ask Hill "$second" &
wait
cat Harbour.txt Hill.txt
