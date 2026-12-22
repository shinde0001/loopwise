#!/bin/bash
cat > worker.sh <<'WORKER'
touch work.lock
trap 'rm -f work.lock; echo "worker: cleaned up"' EXIT
echo 'worker: started'
sleep 5
echo 'worker: finished'
WORKER

{ timeout 0.3 bash worker.sh; status=$?; } 2>/dev/null
echo "status: $status"
ls work.lock 2>/dev/null || echo 'no lock file is left'
