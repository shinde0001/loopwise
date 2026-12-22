#!/bin/bash
set -euo pipefail

add_line() {
  local line=$1 file=$2
  grep -qxF -- "$line" "$file" || echo "$line" >> "$file"
}

add_line "Bo" members.txt
add_line "Amara" members.txt
wc -l < members.txt
