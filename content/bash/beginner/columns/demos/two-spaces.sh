#!/bin/bash
printf 'main  open\n' > door.txt
cut -d ' ' -f 2 door.txt
echo "---"
cut -d ' ' -f 3 door.txt
