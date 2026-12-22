#!/bin/bash
set -euo pipefail

check() {
  false
  echo "check reached its last line"
}

check || echo "check failed"
echo "End of the script."
