#!/bin/bash
# The three members with the most loans
cut -d ';' -f 1 loans.csv | tail -n +2 | sort | uniq -c | sort -n -r | head -n 3
