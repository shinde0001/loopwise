#!/bin/bash
printf '%s\n' 'open at 9.30' 'open at 9:30' 'shelf 9130' > times.txt
echo 'A dot:'
grep -E '9.30' times.txt
echo 'A real dot:'
grep -E '9\.30' times.txt
