#!/bin/bash
printf '%s\n' Amara Luis > one.txt
printf '%s\n' Amara Luis > two.txt
printf '%s\n' Amara Chen > three.txt
cmp -s one.txt two.txt
echo "one and two: status $?"
cmp -s one.txt three.txt
echo "one and three: status $?"
cmp -s one.txt nothing.txt
echo "one and a missing file: status $?"
