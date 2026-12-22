#!/bin/bash
set -euo pipefail
echo "old report" > report.txt
cat > job.sh <<'END'
set -euo pipefail
{
  echo "Report"
  cat "$1"
} > report.txt
END

read -r source
bash job.sh "$source" 2> /dev/null || echo "job failed"
cat report.txt
ls report*
