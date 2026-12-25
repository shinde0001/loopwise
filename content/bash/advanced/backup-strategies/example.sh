#!/bin/bash
# The books were last changed on 6 June. Times are set by hand, so that every run is the same.
touch -d '2026-06-06 12:00' books/*.txt
# Sunday night: a full backup, and a stamp with its time.
tar -czf full-2026-06-07.tar.gz books
touch -d '2026-06-07 02:00' stamp
# Monday: one file changes.
echo 'Ocean Life' >> books/science.txt
touch -d '2026-06-08 11:00' books/science.txt
# Monday night: only what is newer than the stamp.
find books -type f -newer stamp | sort > changed.txt
tar -czf incr-2026-06-08.tar.gz -T changed.txt
echo "in the incremental: $(tar -tzf incr-2026-06-08.tar.gz)"
