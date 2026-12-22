#!/bin/bash
printf 'Nadia\nOwen\nLuis\nAmara\n' > harbour.txt
sort members.txt > b.txt
sort harbour.txt | comm -12 - b.txt
