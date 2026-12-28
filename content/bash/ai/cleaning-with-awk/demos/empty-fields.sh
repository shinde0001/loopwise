#!/bin/bash
# An empty field, and a field that only looks empty.
cat > rows.txt <<'DATA'
1;hill;Water;science;12
2;hill;Blue Hour;;31
3;hill;Ten Bridges; ;44
4;hill;Glass Harbour;novel;17
DATA
echo "--- subject == empty text"
awk -F';' '$4 == "" { print $1 }' rows.txt
echo "--- subject has only spaces, or nothing"
awk -F';' '$4 ~ /^ *$/ { print $1 }' rows.txt
