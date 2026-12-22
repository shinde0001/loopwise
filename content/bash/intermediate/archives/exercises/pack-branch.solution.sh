#!/bin/bash
mkdir -p branch/lists
printf 'Amara\nLuis\n' > branch/lists/members.txt
printf 'Water\n' > branch/lists/titles.txt
printf 'open at 9\n' > branch/notes.txt
# Pack what is inside branch into branch.tar.gz and list it, sorted.
tar -czf branch.tar.gz -C branch lists notes.txt
tar -tzf branch.tar.gz | sort
