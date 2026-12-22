#!/bin/bash
# warns
set -e

copy_all() {
  cp loan.csv /tmp/loans.copy
  echo "  ...and copy_all went on"
}

if copy_all; then
  echo "Backup complete."
fi
echo "Status seen by if: 0, although cp failed."
