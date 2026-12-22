#!/bin/bash
touch new.txt
for_report="new.txt"
if [[ -e $for_report ]]; then echo "it exists"; fi
if [[ ! -s $for_report ]]; then echo "but it is empty"; fi
