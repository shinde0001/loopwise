#!/bin/bash
set -euo pipefail
cat > list.txt
sort -u list.txt > list.txt
cat list.txt
