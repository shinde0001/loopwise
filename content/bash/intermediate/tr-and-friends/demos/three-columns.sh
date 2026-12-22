#!/bin/bash
printf 'Nadia\nOwen\nLuis\nAmara\n' > harbour.txt
sort harbour.txt > a.txt
sort members.txt > b.txt
comm a.txt b.txt
