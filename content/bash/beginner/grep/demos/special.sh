#!/bin/bash
echo "Plain:"
grep -c '.' books/science.txt
echo "With -F:"
grep -c -F '.' books/science.txt
