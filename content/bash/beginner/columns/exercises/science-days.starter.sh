#!/bin/bash
# Loans arrive on standard input: name;title;kind;days
# Show name and days, only for the science books.

cut -d ';' -f 1,4
