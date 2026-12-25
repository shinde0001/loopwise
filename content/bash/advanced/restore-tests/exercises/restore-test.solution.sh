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
  local archive=$1 dir files result
  if [[ ! -s $archive ]]; then
    echo "$archive: FAILED, missing or empty"
    return 1
  fi
  if ! tar -tzf "$archive" > /dev/null 2>&1; then
    echo "$archive: FAILED, cannot read"
    return 1
  fi
  dir=$(mktemp -d)
  tar -xzf "$archive" -C "$dir"
  files=$(find "$dir" -type f ! -name MANIFEST.sha256 | wc -l)
  if (( files == 0 )); then
    result='FAILED, no files'
  elif ! (cd "$dir" && sha256sum -c --quiet MANIFEST.sha256 > /dev/null 2>&1); then
    result='FAILED, checksums differ'
  else
    result="ok, $files files"
  fi
  rm -r "$dir"
  echo "$archive: $result"
  [[ $result == ok* ]]
}
# Each input line is the name of an archive to test. Leave this loop as it is.
failed=0
while read -r archive; do
  restore_test "$archive" || failed=$((failed + 1))
done
echo "failed: $failed"
