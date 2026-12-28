#!/bin/bash
# The export of a branch arrives on standard input, with its header.
# The columns are: id;date;branch;member;title;subject;days
# The AI tool must not see the loan number or the member.
# Print every line without those two columns. A line that has no semicolon is a
# damage in the export: do not print it.
cut -s -d';' --complement -f1,4
