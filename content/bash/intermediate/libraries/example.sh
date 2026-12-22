#!/bin/bash
cat > lib.sh <<'END'
count_lines() {
  local lines
  lines=$(wc -l < "$1")
  echo "$1: $lines"
}
END
source ./lib.sh
count_lines members.txt
count_lines todo.txt
