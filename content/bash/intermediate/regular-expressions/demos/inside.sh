#!/bin/bash
echo 'row 7, shelf 120' > place.txt
grep -oE '[0-9]' place.txt
echo '---'
grep -oE '[0-9]+' place.txt
echo '---'
grep -oE '[a-z]+ [0-9]+' place.txt
