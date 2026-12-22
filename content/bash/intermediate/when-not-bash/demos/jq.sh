#!/bin/bash
cat > branch.json <<'END'
{"branch": "Hill", "loans": [
  {"title": "Water", "days": 12},
  {"title": "Blue Hour", "days": 31}
]}
END
jq -r .branch branch.json
jq '.loans | length' branch.json
jq -r '.loans[] | select(.days > 20) | .title' branch.json
