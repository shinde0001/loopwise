#!/bin/bash
find books -name '*.txt' -print0 | sort -z > list0
mapfile -t -d '' files < list0
echo "Files: ${#files[@]}"
echo "First: ${files[0]}"
