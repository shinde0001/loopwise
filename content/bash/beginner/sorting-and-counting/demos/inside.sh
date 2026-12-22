#!/bin/bash
cut -d ' ' -f 2 logs/access.log > states.txt
sort states.txt > sorted.txt
uniq -c sorted.txt
