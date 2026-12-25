#!/bin/bash
# The first run takes the lock and keeps it.
exec 8> job.lock
flock -n 8 && echo 'first run: lock taken'
# A second run asks for the same lock.
if flock -n job.lock echo 'second run: working'; then
  echo 'second run: done'
else
  echo "second run: refused, status $?"
fi
