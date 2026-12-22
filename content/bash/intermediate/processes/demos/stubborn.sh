#!/bin/bash
cat > stubborn.sh <<'WORKER'
trap '' TERM
sleep 0.6
echo 'stubborn: I finished anyway'
WORKER

{ timeout 0.2 bash stubborn.sh; status=$?; } 2>/dev/null
echo "status: $status"
{ timeout -k 0.2 0.2 bash stubborn.sh; status=$?; } 2>/dev/null
echo "status with -k: $status"
