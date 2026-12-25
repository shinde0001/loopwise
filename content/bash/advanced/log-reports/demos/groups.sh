#!/bin/bash
cat > day.log <<'END'
09:02 INFO  branch=hill event=loan
09:05 INFO  branch=river event=loan
09:07 ERROR branch=hill event=scan
10:12 INFO  branch=hill event=loan
10:15 INFO  branch=centre event=loan
END
# One counter for each branch. The order of "for (b in n)" is not fixed, so sort.
awk '{ n[$3]++ } END { for (b in n) print b, n[b] }' day.log | sort
