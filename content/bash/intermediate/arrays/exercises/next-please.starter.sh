#!/bin/bash
# The names arrive on standard input, in the order of arrival.
mapfile -t queue
echo "Now: $queue"
