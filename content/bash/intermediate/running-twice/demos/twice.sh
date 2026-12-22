#!/bin/bash
cat > setup.sh <<'END'
mkdir backup
echo "harbour" >> backup/branches.txt
echo "lines now: $(wc -l < backup/branches.txt)"
END

echo "--- first run"
bash setup.sh
echo "--- second run"
bash setup.sh
