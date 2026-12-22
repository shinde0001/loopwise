#!/bin/bash
set -euo pipefail
echo "old report" > report.txt
cat > job.sh <<'END'
set -euo pipefail
new=$(mktemp report.txt.XXXXXX)
trap 'rm -f "$new"' EXIT
{
  echo "Report"
  cat "$1"
} > "$new"
mv "$new" report.txt
END

read -r source
bash job.sh "$source" 2> /dev/null || echo "job failed"
cat report.txt
ls report*
