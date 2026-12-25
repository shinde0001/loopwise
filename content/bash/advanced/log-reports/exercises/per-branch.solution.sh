#!/bin/bash
# The input is the log of one day. The branch is always the third field.
awk '{ n[substr($3, 8)]++ } END { for (b in n) print b, n[b] }' | sort
