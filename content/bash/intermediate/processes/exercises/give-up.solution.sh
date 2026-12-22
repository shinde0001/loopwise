#!/bin/bash
cat > backup.sh <<'JOB'
echo 'backup: started'
sleep 3
echo 'backup: finished'
JOB

timeout 0.3 bash backup.sh 2>/dev/null
echo "status $?"
