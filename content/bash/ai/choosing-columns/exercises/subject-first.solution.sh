#!/bin/bash
# The export of a branch arrives on standard input. The first line is the header.
# The columns are: id;date;branch;member;title;subject;days
# Print one line SUBJECT;TITLE for each loan, without the header.
tail -n +2 | awk -F';' -v OFS=';' '{ print $6, $5 }'
