#!/bin/bash
mkdir -p work
echo 'version 1' > work/plan.txt
tar -czf full.tar.gz work
echo 'version 2' > work/plan.txt
tar -czf incr-1.tar.gz work/plan.txt
echo 'version 3' > work/plan.txt
tar -czf incr-2.tar.gz work/plan.txt
# The disk breaks. Restore: the full first, then each incremental in order.
rm -r work
mkdir restore
for archive in full.tar.gz incr-1.tar.gz incr-2.tar.gz; do
  tar -xzf "$archive" -C restore
  echo "after $archive: $(cat restore/work/plan.txt)"
done
