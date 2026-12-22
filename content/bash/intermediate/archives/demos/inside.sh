#!/bin/bash
archive=logs.tar.gz
tar -czf "$archive" logs
count=$(tar -tzf "$archive" | grep -vc '/$')
echo "files in the archive: $count"
