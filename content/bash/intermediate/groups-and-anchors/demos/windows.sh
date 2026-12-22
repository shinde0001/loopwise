#!/bin/bash
printf 'H-1042\r\n' > from-windows.txt
grep -cE '^H-[0-9]{4}$' from-windows.txt
tr -d '\r' < from-windows.txt | grep -cE '^H-[0-9]{4}$'
