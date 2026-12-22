#!/bin/bash
# The password is made up.
cat > job.sh <<'END'
set -x
password="open-sesame"
echo "connecting" > /dev/null
END

bash job.sh
