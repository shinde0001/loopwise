#!/bin/bash
mkdir -p hill centre
echo 'v1' > hill/plan.txt
cp hill/plan.txt centre/
touch -d '2026-06-08 09:00' centre/plan.txt
# At Hill, an older version comes back from an archive, with its old time.
echo 'v0, from the archive' > hill/plan.txt
touch -d '2026-06-01 09:00' hill/plan.txt
cp -u hill/plan.txt centre/
echo "centre has: $(cat centre/plan.txt)"
if cmp -s hill/plan.txt centre/plan.txt; then echo 'same'; else echo 'different, and cp -u did not notice'; fi
