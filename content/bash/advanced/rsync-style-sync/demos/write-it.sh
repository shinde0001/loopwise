#!/bin/bash
mkdir -p centre
cp books/*.txt centre/
echo 'Ocean Life' >> books/science.txt
for file in books/*.txt; do
  name=${file#books/}
  echo "checking $name"
done
