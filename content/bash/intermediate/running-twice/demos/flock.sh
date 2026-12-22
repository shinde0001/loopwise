#!/bin/bash
cat > job.sh <<'END'
exec 9> job.lock
if ! flock -n 9; then
  echo "busy"
  exit 1
fi
echo "working"
if [[ ${1:-} == start-second ]]; then
  bash -c 'exec 9>&-; bash job.sh' || echo "second run: status $?"
fi
END

bash job.sh start-second
echo "--- later"
bash job.sh
[[ -f job.lock ]] && echo "the file stays, the lock is free"
