#!/bin/bash
cat > worker.sh <<'WORKER'
echo 'worker: started'
kill -TERM "$$"
echo 'worker: finished'
WORKER

{ bash worker.sh; status=$?; } 2>/dev/null
echo "status: $status"
echo "signal: $(kill -l "$status")"
