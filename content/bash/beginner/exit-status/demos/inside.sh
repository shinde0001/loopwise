#!/bin/bash
grep -q "Water" books/science.txt
found=$?
grep -q "Water" books/novels.txt
other=$?
echo "science: $found, novels: $other"
