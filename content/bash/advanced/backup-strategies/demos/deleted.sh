#!/bin/bash
mkdir -p work
echo 'keep' > work/plan.txt
echo 'old' > work/draft.txt
tar -czf full.tar.gz work
touch -d '2026-06-07 02:00' stamp
# Monday: the draft is deleted on purpose, the plan changes.
rm work/draft.txt
echo 'keep, changed' > work/plan.txt
find work -type f -newer stamp > changed.txt
tar -czf incr.tar.gz -T changed.txt
# Restore both.
mkdir restore
tar -xzf full.tar.gz -C restore
tar -xzf incr.tar.gz -C restore
ls restore/work
