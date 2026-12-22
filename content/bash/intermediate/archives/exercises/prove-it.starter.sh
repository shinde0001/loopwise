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
