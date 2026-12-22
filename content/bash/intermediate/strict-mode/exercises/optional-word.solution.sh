#!/bin/bash
set -euo pipefail

read -r line || true
read -ra words <<< "${line:-}"
name=${words[0]:-}
if [[ -z $name ]]; then
  echo "No branch given."
  exit 1
fi
echo "Branch: $name"
echo "City: ${words[1]:-unknown}"
