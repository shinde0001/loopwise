#!/bin/bash
# The backup: the books, and a list of their checksums made at the same moment.
sha256sum books/*.txt > MANIFEST.sha256
tar -czf backup.tar.gz books MANIFEST.sha256
# The restore test: unpack into a new, empty folder, never over the originals.
dir=$(mktemp -d)
tar -xzf backup.tar.gz -C "$dir"
cd "$dir" || exit 1
if sha256sum -c --quiet MANIFEST.sha256; then
  echo "restore test ok: $(find books -type f | wc -l) files as packed"
else
  echo 'restore test FAILED'
fi
