#!/bin/bash
cat > job.sh <<'END'
if ! mkdir job.lock 2> /dev/null; then
  echo "another run is busy, I stop"
  exit 1
fi
trap 'rmdir job.lock' EXIT
echo "working"
if [[ ${1:-} == start-second ]]; then
  bash job.sh || echo "second run: status $?"
fi
echo "done"
END

bash job.sh start-second
echo "--- later"
bash job.sh
