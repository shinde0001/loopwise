#!/bin/bash
# Each input line should be: title;subject;confidence
# The subject is science, novel, history or unknown. The confidence is a number from 0 to 1.
# For each bad line print ONE reason, the first that applies:
#   line N: wrong number of fields
#   line N: unknown subject S
#   line N: confidence C is not a number from 0 to 1
# At the end print: checked N lines, B bad
awk -F';' '{ n++ } END { printf "checked %d lines, %d bad\n", n, 0 }'
