#!/bin/bash
awk '{ n[$2]++ } END { for (k in n) print k, n[k] }' logs/access.log | sort
