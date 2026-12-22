#!/bin/bash
set -euo pipefail

read -r branch
words=()
read -ra words <<< "$branch"
name=${words[0]}
city=${words[1]}
echo "Branch: $name"
echo "City: $city"
