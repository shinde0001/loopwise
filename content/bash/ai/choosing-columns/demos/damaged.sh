#!/bin/bash
# A damaged line in the export: it has no delimiter at all.
cat > export.txt <<'DATA'
103;2026-03-03;hill;Chen;The Night Sky;science;5
--- export stopped here ---
104;2026-03-05;hill;Dana;Ten Bridges;history;44
DATA
echo "--- cut -f6"
cut -d';' -f6 export.txt
echo "--- cut -s -f6"
cut -s -d';' -f6 export.txt
