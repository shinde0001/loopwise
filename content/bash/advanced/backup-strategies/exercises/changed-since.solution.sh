#!/bin/bash
# The times of the files. Leave these lines as they are.
touch -d '2026-06-01 09:00' books/history.txt
touch -d '2026-06-03 14:00' books/novels.txt
touch -d '2026-06-05 10:30' books/science.txt
touch -d '2026-06-02 08:00' members.txt
# The input is the time of the last backup.
read -r when
touch -d "$when" stamp
find books members.txt -type f -newer stamp | sort
echo "files for the incremental: $(find books members.txt -type f -newer stamp | wc -l)"
