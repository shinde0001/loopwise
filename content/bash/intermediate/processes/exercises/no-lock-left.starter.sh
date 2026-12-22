#!/bin/bash
cat > job.sh <<'JOB'
touch job.lock
sleep "$1"
echo 'job: finished'
rm job.lock
JOB

read -r seconds
timeout 0.3 bash job.sh "$seconds" 2>/dev/null
echo "status $?"
if [[ -e job.lock ]]; then echo 'lock left'; else echo 'no lock'; fi
