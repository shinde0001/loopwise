#!/bin/bash
cat > catalogue.json <<'END'
[{"title": "Water", "branch": "Hill", "out": true},
 {"title": "Blue Hour", "branch": "Harbour", "out": true},
 {"title": "Glass Harbour", "branch": "Hill", "out": false},
 {"title": "The Night Sky", "branch": "Hill", "out": true}]
END
read -r branch
jq -r --arg branch "$branch" '.[] | select(.branch == $branch and .out) | .title' catalogue.json
