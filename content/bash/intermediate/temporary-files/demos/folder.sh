#!/bin/bash
set -euo pipefail
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

sort members.txt > "$work/sorted"
tail -n 1 "$work/sorted"
stat -c '%A' "$work"
