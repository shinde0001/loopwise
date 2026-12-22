#!/bin/bash
echo "Lines 6 to 8:"
sed -n '6,8p' logs/access.log
echo "From the first Tuesday line to the first Thursday line:"
sed -n '/^Tuesday/,/^Thursday/p' logs/backup.log
