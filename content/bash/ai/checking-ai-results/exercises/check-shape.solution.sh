#!/bin/bash
# Each input line should be: title;subject;confidence
# The subject is science, novel, history or unknown. The confidence is a number from 0 to 1.
# For each bad line print ONE reason, the first that applies:
#   line N: wrong number of fields
#   line N: unknown subject S
#   line N: confidence C is not a number from 0 to 1
# At the end print: checked N lines, B bad
awk -F';' '
{
  n++
  if (NF != 3) { print "line " NR ": wrong number of fields"; bad++ }
  else if ($2 !~ /^(science|novel|history|unknown)$/) { print "line " NR ": unknown subject " $2; bad++ }
  else if ($3 !~ /^[0-9]+(\.[0-9]+)?$/ || $3 + 0 > 1) { print "line " NR ": confidence " $3 " is not a number from 0 to 1"; bad++ }
}
END { printf "checked %d lines, %d bad\n", n, bad }'
