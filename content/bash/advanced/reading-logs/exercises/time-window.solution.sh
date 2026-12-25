#!/bin/bash
# Makes the same log of 100000 lines at every run: five branches, two lines a second.
awk 'BEGIN {
  split("centre harbour hill river station", b, " ")
  for (i = 0; i < 100000; i++) {
    s = 7200 + int(i / 2)
    lvl = "INFO"; ev = "event=read"
    if (i % 997 == 0) { lvl = "WARN"; ev = "event=slow" }
    if (i % 7919 == 3) { lvl = "ERROR"; ev = "event=copy error=timeout" }
    if (i % 15013 == 7) { lvl = "ERROR"; ev = "event=copy error=no-such-file" }
    if (i == 61234) { lvl = "ERROR"; ev = "event=copy error=disk-full" }
    printf "2026-06-04T%02d:%02d:%02dZ %-5s branch=%s %s\n", int(s / 3600), int(s % 3600 / 60), s % 60, lvl, b[i % 5 + 1], ev
  }
}' > server.log
# Each input line is a time window: FROM and TO, as HH:MM.
while read -r from to; do
  awk -v a="2026-06-04T$from" -v b="2026-06-04T$to" '$1 >= a && $1 < b' server.log > window.log
  echo "$from-$to lines=$(wc -l < window.log) errors=$(grep -c ' ERROR ' window.log)"
  grep ' ERROR ' window.log
done
