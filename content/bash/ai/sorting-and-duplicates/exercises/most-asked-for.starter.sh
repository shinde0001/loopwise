#!/bin/bash
# Loan lines arrive on standard input: id;branch;title;subject;days
# Some loans were exported twice (the same loan number). Count each loan once.
# Print the three titles with the most loans as TITLE: N, the most first.
# When two titles have the same number, the one that comes first in the alphabet goes first.
cat
