#!/bin/bash
# A good line has four fields and a number at the end.
awk -F ';' 'NF != 4 || $4 !~ /^[0-9]+$/ { print "line " NR ": " $0 }'
