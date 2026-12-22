#!/bin/bash
cat > job.sh <<'END'
set -e
echo "start"
cp "$1" copy.txt
echo "copied"
END

read -r file
bash job.sh "$file" 2> /dev/null || true
