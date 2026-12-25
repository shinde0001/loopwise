#!/bin/bash
tar -czf backup.tar.gz books logs
rm books/novels.txt
# The name must be written exactly as the archive lists it.
tar -tzf backup.tar.gz | grep novels
tar -xzf backup.tar.gz books/novels.txt
echo "back: $(head -n 1 books/novels.txt)"
# -O prints a file from the archive instead of writing it.
tar -xzf backup.tar.gz -O logs/backup.log | head -n 2
