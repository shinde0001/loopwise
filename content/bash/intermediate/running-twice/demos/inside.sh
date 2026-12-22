#!/bin/bash
set -euo pipefail
mkdir -p marks
for branch in harbour hill; do
  if [[ -e marks/$branch ]]; then
    echo "$branch: already done"
  else
    touch "marks/$branch"
    echo "$branch: done now"
  fi
done
for branch in harbour hill; do
  [[ -e marks/$branch ]] && echo "$branch: skip"
done
