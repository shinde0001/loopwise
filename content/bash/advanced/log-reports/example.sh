#!/bin/bash
# A daily report from the library's access log: lines and errors for each hour.
printf '%-6s %4s %6s\n' hour ok errors
awk '{ h = substr($1, 1, 2); n[h]++; if ($2 == "ERROR") e[h]++ }
  END { for (h in n) printf "%-6s %4d %6d\n", h ":00", n[h] - e[h], e[h] }' logs/access.log | sort
awk '$2 == "ERROR" { e++ } END { printf "%-6s %4d %6d\n", "total", NR - e, e }' logs/access.log
