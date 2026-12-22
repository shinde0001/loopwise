#!/bin/bash
cat > worker.sh <<'WORKER'
touch work.lock
trap 'rm -f work.lock; echo "worker: cleaned up"' EXIT
kill -KILL "$$"
WORKER

{ bash worker.sh; status=$?; } 2>/dev/null
echo "status: $status"
ls work.lock
