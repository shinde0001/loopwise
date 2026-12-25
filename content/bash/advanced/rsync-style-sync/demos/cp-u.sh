#!/bin/bash
mkdir -p hill centre
echo 'v1' > hill/a.txt
echo 'v1' > hill/b.txt
cp hill/*.txt centre/
touch -d '2026-06-07 02:00' hill/*.txt centre/*.txt
# Monday: b changes at Hill.
echo 'v2' > hill/b.txt
touch -d '2026-06-08 11:00' hill/b.txt
# -u copies only when the source is newer, or the copy is missing. -v names what it copies.
cp -uv hill/a.txt hill/b.txt centre/
