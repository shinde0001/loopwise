#!/bin/bash
printf 'Amara;4811\nChen;4822\nRosa;4821\n' > cards.txt
printf 'Amara;main\nLuis;main\nRosa;hill\n' > branches.txt
echo "In both files:"
join -t ';' cards.txt branches.txt
echo "And the lines of file 1 without a partner:"
join -t ';' -a 1 cards.txt branches.txt
