#!/bin/bash
printf '%s\n' '7' '7,12,40' '7,,12' '7,' > lists.txt
grep -E '^[0-9]+(,[0-9]+)*$' lists.txt
