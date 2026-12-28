#!/bin/bash
# The export of a branch arrives on standard input, with its header.
# The columns are: id;date;branch;member;title;subject;days   (the date is year-month-day)
# For each loan, print MONTH;SUBJECT, for example 03;science. Skip the header.
tail -n +2 | awk -F';' -v OFS=';' '{ print substr($2, 6, 2), $6 }'
