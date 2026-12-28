#!/bin/bash
# A call that never answers must not hold the night. timeout ends it after a time, with status 124.
timeout 0.2 sleep 5
echo "the call ended with status $?"
timeout 1 echo "a quick call"
echo "the call ended with status $?"
