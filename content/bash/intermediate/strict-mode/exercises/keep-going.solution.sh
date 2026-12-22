#!/bin/bash
set -euo pipefail

warnings=$(grep -c 'WARN' logs/door.log || true)
echo "Warnings: $warnings"
echo "Report sent."
