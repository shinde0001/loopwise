#!/bin/bash
cat > all.log <<'END'
2026-06-04T03:00:02Z INFO  job=backup branch=hill event=start
2026-06-04T03:00:05Z INFO  job=backup branch=river event=start
2026-06-04T03:12:07Z ERROR job=backup branch=hill event=copy file=loans.csv
END
echo '--- only Hill:'
grep ' branch=hill ' all.log
echo '--- which file failed:'
awk '$2 == "ERROR" { for (i = 3; i <= NF; i++) if ($i ~ /^file=/) print substr($i, 6) }' all.log
