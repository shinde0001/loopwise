#!/bin/bash
tail -n +2 loans.csv | sort -t ';' -k 4 -n -r | head -n 1
