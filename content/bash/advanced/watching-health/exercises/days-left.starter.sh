#!/bin/bash
# The size of the disk in kB. Leave this line as it is.
size=41152736
# Each input line is one morning: a day number and the used space in kB.
while read -r day used; do
  echo "day $day: $used kB used"
done
