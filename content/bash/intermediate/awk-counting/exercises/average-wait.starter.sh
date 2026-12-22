#!/bin/bash
# One number of minutes on each line.
awk '{ sum += $1 } END { print sum / NR }'
