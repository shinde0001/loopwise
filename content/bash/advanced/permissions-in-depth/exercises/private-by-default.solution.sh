#!/bin/bash
# The night report of the members. Nobody but the owner may read it.
umask 077
mkdir -p reports
cut -d';' -f1 loans.csv | sort -u > reports/members.txt
grep -c ';' loans.csv > reports/count.txt

stat -c '%a %n' reports reports/count.txt reports/members.txt
