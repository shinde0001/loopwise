#!/bin/bash
cat > backup.sh <<'END'
cp loan.csv backup/
END
mkdir -p backup
bash backup.sh 2> /dev/null
echo "status: $?"
