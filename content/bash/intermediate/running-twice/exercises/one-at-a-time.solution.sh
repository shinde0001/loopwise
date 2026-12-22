#!/bin/bash
cat > job.sh <<'END'
set -e
if ! mkdir job.lock 2> /dev/null; then
  echo "busy"
  exit 3
fi
trap 'rmdir job.lock' EXIT
echo "working"
if [[ ${1:-} == start-second ]]; then
  bash job.sh || echo "second run: status $?"
fi
echo "done"
END

read -r busy
if [[ $busy == yes ]]; then mkdir job.lock; fi
bash job.sh start-second || echo "first run: status $?"
if [[ -d job.lock ]]; then echo "lock left"; fi
