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
# Last night's log was rotated and compressed.
gzip -c server.log > server.log.1.gz
echo "errors in the packed log: $(zgrep -c ' ERROR ' server.log.1.gz)"
zcat server.log.1.gz | tail -n 1
