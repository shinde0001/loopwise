#!/bin/bash
sort members.txt > sorted.txt
echo "Lines that diff reports:"
diff members.txt sorted.txt | grep -c '^[<>]'
sort members.txt > again.txt
diff again.txt sorted.txt
echo "After sorting both: status $?"
