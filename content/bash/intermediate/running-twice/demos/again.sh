#!/bin/bash
cat > setup.sh <<'END'
set -e
mkdir -p backup
touch backup/branches.txt
grep -qxF 'harbour' backup/branches.txt || echo 'harbour' >> backup/branches.txt
echo "lines now: $(wc -l < backup/branches.txt)"
END

echo "--- first run"
bash setup.sh
echo "--- second run"
bash setup.sh
