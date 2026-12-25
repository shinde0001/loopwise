#!/bin/bash
printf '%s\n' 'Ana Lee' 'Bo Chan' > members.txt
name='Ana members.txt; echo HACKED #'
echo "glued into code:"
bash -c "grep -c $name members.txt"
echo "given as an argument:"
grep -c -- "$name" members.txt
