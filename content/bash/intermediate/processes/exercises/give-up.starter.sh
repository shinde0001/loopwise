#!/bin/bash
cat > backup.sh <<'JOB'
echo 'backup: started'
sleep 3
echo 'backup: finished'
JOB

bash backup.sh
echo "status $?"
