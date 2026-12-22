#!/bin/bash
# Count the errors of the night in the backup log.
set -euo pipefail

log=${1:-logs/backup.log}
if [[ ! -r $log ]]; then
  echo "report: cannot read $log" >&2
  exit 2
fi
errors=$(grep -c 'ERROR' "$log" || true)
echo "Lines with ERROR: $errors"
