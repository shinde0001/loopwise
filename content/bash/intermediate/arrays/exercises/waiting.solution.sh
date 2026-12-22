#!/bin/bash
# The names arrive on standard input, one on each line.
mapfile -t names
echo "Waiting: ${#names[@]}"
echo "Last: ${names[-1]}"
