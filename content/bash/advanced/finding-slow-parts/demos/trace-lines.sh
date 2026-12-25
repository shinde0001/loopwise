#!/bin/bash
cat > small.sh <<'END'
for kind in novel science; do
  grep -c "$kind" loans.csv
done
END

PS4='+ line ${LINENO}: ' bash -x small.sh
