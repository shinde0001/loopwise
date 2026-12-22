#!/bin/bash
echo 'H-10427' > card.txt
grep -cE 'H-[0-9]{4}' card.txt
grep -oE 'H-[0-9]{4}' card.txt
grep -cE 'H-[0-9]{4}$' card.txt
grep -cE '^H-[0-9]{5}$' card.txt
