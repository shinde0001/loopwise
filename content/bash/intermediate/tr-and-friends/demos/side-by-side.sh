#!/bin/bash
printf 'Rosa\nChen\nSamir\n' > names.txt
printf '4821\n4822\n4823\n' > cards.txt
paste -d ';' names.txt cards.txt
