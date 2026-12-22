#!/bin/bash
mkdir -p jobs
cat > jobs/nightly.sh <<'END'
tar -czf books.tar.gz books
echo "archive made"
END
cd logs || exit 1
env -i PATH=/usr/bin:/bin bash ../jobs/nightly.sh
