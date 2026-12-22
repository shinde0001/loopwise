#!/bin/bash
export BRANCH=Harbour
cat > show.sh <<'END'
echo "branch: [${BRANCH:-not set}]"
echo "PATH: $PATH"
END
env -i PATH=/usr/bin:/bin bash show.sh
