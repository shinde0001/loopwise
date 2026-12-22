#!/bin/bash
sort members.txt | tee sorted.txt | head -n 2
echo '--- the file:'
wc -l < sorted.txt
echo 'checked by Bo' | tee -a sorted.txt > /dev/null
tail -n 1 sorted.txt
