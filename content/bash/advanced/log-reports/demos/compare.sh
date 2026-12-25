#!/bin/bash
# Each morning the report keeps its counts in a file named by the day.
printf '%s\n' 'centre 1180' 'harbour 90' 'hill 312' > counts-2026-06-03.txt
printf '%s\n' 'centre 1204' 'harbour 87' 'hill 312' > counts-2026-06-04.txt
# join puts the two numbers of each branch on one line. Both files are sorted by branch.
join counts-2026-06-03.txt counts-2026-06-04.txt
