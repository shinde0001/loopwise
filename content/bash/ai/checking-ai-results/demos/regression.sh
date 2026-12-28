#!/bin/bash
# Compare the new accuracy with the last accepted one. A drop of more than 5 points is a reason to stop.
decide() {
  awk -v old="$1" -v new="$2" 'BEGIN {
    if (new >= old) print "accept: " new " is not below " old
    else if (new >= old - 5) print "accept, but lower: " new " against " old
    else print "reject: " new " is more than 5 below " old }'
}
decide 80 85
decide 80 77
decide 80 75
decide 80 74
