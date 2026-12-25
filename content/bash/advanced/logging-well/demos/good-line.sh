#!/bin/bash
cat > backup.log <<'END'
2026-06-04T03:00:02Z INFO  job=backup branch=hill run=0300 event=start
2026-06-04T03:12:07Z ERROR job=backup branch=hill run=0300 event=copy file=loans.csv error="no such file"
2026-06-04T03:12:08Z INFO  job=backup branch=hill run=0300 event=end status=1 seconds=726
END
# Every question has an answer in the line itself.
grep 'event=end' backup.log
