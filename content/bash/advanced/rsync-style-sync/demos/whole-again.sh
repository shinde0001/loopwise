#!/bin/bash
mkdir -p centre
cp books/*.txt centre/
# One day later. Only one book list changed.
echo 'Ocean Life' >> books/science.txt
copied=0
for file in books/*.txt; do
  cp "$file" centre/
  copied=$((copied + 1))
done
echo "copied $copied files to send one change"
