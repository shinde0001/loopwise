#!/bin/bash
# A "name" that somebody typed at the desk
who='x" || 1 || "'
echo 'Pasted into the program:'
awk -F ';' "NR > 1 && \$1 == \"$who\" { n++ } END { print n + 0 }" loans.csv
echo 'Given with -v:'
awk -F ';' -v who="$who" 'NR > 1 && $1 == who { n++ } END { print n + 0 }' loans.csv
