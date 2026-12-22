#!/bin/bash
tar -czf books.tar.gz books
sha256sum books/*.txt > books.sha256
mkdir restore
tar -xzf books.tar.gz -C restore
# The input names files in restore/books that somebody changed afterwards.
while read -r name; do
  echo 'scribble' >> "restore/books/$name"
done
# Now check the restored files against books.sha256.
cd restore || exit 1
if sha256sum -c --quiet ../books.sha256 2> /dev/null; then
  echo 'all files as packed'
else
  echo 'do not use this copy'
fi
