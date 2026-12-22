#!/bin/bash
awk '{ print "line " NR " has " NF " fields, the last one is " $NF }' <<'TEXT'
one two
   three    four   five
six
TEXT
