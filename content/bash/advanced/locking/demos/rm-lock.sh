#!/bin/bash
# Run 1 takes the lock, and is still working.
exec 8> job.lock
flock -n 8 && echo 'run 1: lock taken'
# Somebody removes the lock file while run 1 is busy.
rm job.lock
# Run 2 opens job.lock, which is now a new, empty file.
exec 7> job.lock
flock -n 7 && echo 'run 2: lock taken too'
