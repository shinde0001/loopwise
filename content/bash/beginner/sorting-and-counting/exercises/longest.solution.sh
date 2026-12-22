#!/bin/bash
sort -t ';' -k 4,4 -n -r > by-days.txt
head -n 3 by-days.txt
