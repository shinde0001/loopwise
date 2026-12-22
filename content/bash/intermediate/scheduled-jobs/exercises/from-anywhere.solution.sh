#!/bin/bash
mkdir -p jobs
cat > jobs/loans.sh <<'END'
cd "$(dirname "$0")/.." || exit 1
echo "loans: $(tail -n +2 loans.csv | grep -c .)"
END
# This is how cron would start it: from another folder.
cd logs || exit 1
env -i PATH=/usr/bin:/bin bash ../jobs/loans.sh
