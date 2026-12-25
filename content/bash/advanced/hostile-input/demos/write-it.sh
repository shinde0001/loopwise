#!/bin/bash
printf '%s\n' 'Ana Lee' 'Bo Chan' > members.txt
name='Ana members.txt; echo HACKED #'
count=$(bash -c "grep -c $name members.txt")
echo "$count"
