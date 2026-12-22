#!/bin/bash
# A good line has four fields and a number at the end.
awk -F ';' 'NF == 4 { print "line " NR ": " $0 }'
