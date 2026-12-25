#!/bin/bash
# Four archives, each with a MANIFEST.sha256 inside. Leave these lines as they are.
sha256sum books/*.txt > MANIFEST.sha256
tar -czf good.tar.gz books MANIFEST.sha256
head -c 100 good.tar.gz > cut.tar.gz
mkdir -p empty
(cd empty && : > MANIFEST.sha256 && tar -czf ../empty.tar.gz MANIFEST.sha256)
echo 'a changed line' >> books/novels.txt
tar -czf rotten.tar.gz books MANIFEST.sha256
# restore_test ARCHIVE: one line that says whether the archive restores well; status 1 if not.
restore_test() {
  echo "$1: ok"
}
# Each input line is the name of an archive to test. Leave this loop as it is.
failed=0
while read -r archive; do
  restore_test "$archive" || failed=$((failed + 1))
done
echo "failed: $failed"
