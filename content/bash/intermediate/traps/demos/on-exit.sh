#!/bin/bash
set -e

cat > job.sh <<'END'
set -e
trap 'echo "goodbye, status $?"' EXIT
echo "working"
if [[ $1 == fail ]]; then
  cp nothing.txt copy.txt
fi
echo "done"
END

bash job.sh ok
echo "--- second run"
bash job.sh fail || true
