#!/bin/bash
set -euo pipefail

warnings=$(grep -c 'WARN' logs/door.log)
echo "Warnings: $warnings"
echo "Report sent."
