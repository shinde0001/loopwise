#!/bin/bash
printf 'Nadia\nOwen\nLuis\nAmara\n' > harbour.txt
sort harbour.txt > a.txt
sort members.txt > b.txt
echo "In both:"
comm -12 a.txt b.txt
echo "Only at Harbour:"
comm -23 a.txt b.txt
