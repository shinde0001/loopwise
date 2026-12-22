#!/bin/bash
cut -d ';' -f 1 loans.csv | sort | uniq -c
