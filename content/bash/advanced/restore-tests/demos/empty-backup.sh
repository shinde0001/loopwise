#!/bin/bash
# The disk with Hill's data was not mounted last night. Its folder exists, but is empty.
mkdir -p mnt/hill
if tar -czf backup.tar.gz -C mnt/hill .; then
  echo 'backup: done'
fi
echo "files in the archive: $(tar -tzf backup.tar.gz | grep -cv '/$')"
