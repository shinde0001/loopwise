#!/bin/bash
printf 'Nadia\nOwen\nLuis\nAmara\n' > harbour.txt
sort harbour.txt > a.txt
sort members.txt > b.txt
comm -12 a.txt b.txt
