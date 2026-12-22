#!/bin/bash
mkdir -p jobs
cat > jobs/count.sh <<'END'
cd "$(dirname "$0")/.." || exit 1
grep -c . members.txt
END
cd photos || exit 1
bash ../jobs/count.sh
