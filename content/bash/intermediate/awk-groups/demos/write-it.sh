#!/bin/bash
awk '{ n[$2]++ } END { for (s in n) print s, n[s] }' logs/access.log | sort
