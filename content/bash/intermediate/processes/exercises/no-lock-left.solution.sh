#!/bin/bash
cat > job.sh <<'JOB'
touch job.lock
trap 'rm -f job.lock; echo "job: cleaned"' EXIT
sleep "$1"
echo 'job: finished'
JOB

read -r seconds
timeout 0.3 bash job.sh "$seconds" 2>/dev/null
echo "status $?"
if [[ -e job.lock ]]; then echo 'lock left'; else echo 'no lock'; fi
