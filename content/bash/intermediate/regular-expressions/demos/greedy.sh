#!/bin/bash
echo 'Lost: "Water" and "Blue Hour"' > lost.txt
echo 'Greedy:'
grep -oE '".*"' lost.txt
echo 'Up to the next quote:'
grep -oE '"[^"]*"' lost.txt
