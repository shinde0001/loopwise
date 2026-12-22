#!/bin/bash
mkdir job.lock
cat > job.sh <<'END'
trap 'rmdir job.lock' EXIT
mkdir job.lock 2> /dev/null || { echo "busy"; exit 1; }
echo "working"
END

bash job.sh
[[ -d job.lock ]] || echo "the lock of the other run is gone"
