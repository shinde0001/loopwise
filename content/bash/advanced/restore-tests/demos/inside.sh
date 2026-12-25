#!/bin/bash
tar -czf good.tar.gz books
head -c 80 good.tar.gz > cut.tar.gz
passed=0
failed=0
for archive in good.tar.gz cut.tar.gz missing.tar.gz; do
  if [[ -s $archive ]] && tar -tzf "$archive" > /dev/null 2>&1; then
    passed=$((passed + 1))
  else
    failed=$((failed + 1))
  fi
done
echo "passed=$passed failed=$failed"
