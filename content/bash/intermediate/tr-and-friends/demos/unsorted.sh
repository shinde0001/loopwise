#!/bin/bash
printf 'Nadia\nOwen\nLuis\nAmara\n' > harbour.txt
comm -12 harbour.txt members.txt
