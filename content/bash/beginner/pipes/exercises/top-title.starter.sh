#!/bin/bash
# Loans arrive on standard input: name;title;kind;days

cut -d ';' -f 2 | sort | uniq -c
