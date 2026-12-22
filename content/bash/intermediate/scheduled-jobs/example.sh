#!/bin/bash
mkdir -p jobs
cat > jobs/count.sh <<'END'
cd "$(dirname "$0")/.." || exit 1
echo "members: $(grep -c . members.txt)"
END
cd logs || exit 1
env -i PATH=/usr/bin:/bin bash ../jobs/count.sh >> ../cron.log 2>&1
cat ../cron.log
