#!/bin/bash
set -euo pipefail
cat > loans.json <<'END'
[{"title": "Water", "days": 12, "out": true},
 {"title": "Blue Hour", "days": 31, "out": false},
 {"title": "Glass Harbour", "days": 9, "out": true}]
END
jq -r '.[] | select(.out) | .title' loans.json
jq '.[].days' loans.json | awk '{ sum += $1 } END { printf "average: %.2f\n", sum / NR }'
