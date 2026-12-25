#!/bin/bash
# The times are set by hand, so that the result is the same at every run.
touch -d '2026-06-06 15:00' books/history.txt
touch -d '2026-06-08 11:00' books/novels.txt
touch -d '2026-06-08 16:30' books/science.txt
touch -d '2026-06-07 02:00' stamp
echo 'changed since the stamp:'
find books -type f -newer stamp | sort
